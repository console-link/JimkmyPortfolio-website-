# JimkmyPortfolio-website-
# Karanja James Thanju — Portfolio

The portfolio is a React + Vite single-page application. Project case studies from the original site remain available in the project archive at `/Blog.html`.

## Local development

1. Install Node.js 20.19+ or 22.12+ and npm.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and add the Supabase project URL and anon/publishable key.
4. Start the development server with `npm run dev`.

The public portfolio and its original featured projects work without Supabase. Supabase is required for the private project editor at `/admin` and for publishing projects from the browser.

## Supabase project editor

1. For a new Supabase project, run [`supabase/schema.sql`](./supabase/schema.sql) and then [`supabase/project-gallery.sql`](./supabase/project-gallery.sql) in its SQL editor. If the portfolio schema is already installed, run only the additive gallery migration.
2. In Authentication, disable public sign-ups and create or invite the portfolio editor account.
3. In Authentication → Users, set that user's **app metadata** to `{"role":"admin"}`. Do not put this role in user-editable metadata.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` for local work and in the VPS build environment.
5. Build the site after setting those variables. The Supabase anon/publishable key is intended for browser use; the service-role key must never be added to this app.

The SQL policies allow public reads of published projects, but only authenticated users with the trusted `app_metadata.role = admin` claim can manage projects or upload project images.

The admin editor keeps the cover image separate and supports up to 10 additional gallery images per project (5 MB each), with descriptions and ordering controls. Gallery images appear in the React project details dialog. When applying the gallery migration to an existing Supabase project, rebuild the frontend after deploying this code.

## Deploy to a VPS Kubernetes cluster

This is a static React/Vite frontend. Run it as an Nginx web Deployment and Service; it does not need a Node.js server in the cluster. Supabase stays external and provides the project database, authentication, and image storage. The container listens on port `8080`, runs as a non-root user, and includes `/healthz` probes. Kubernetes settings are in [`k8s/`](./k8s/).

### Requirements and settings

- A working Kubernetes cluster, a working `kubectl` context, and permission to create a namespace, Deployment, Service, and Ingress.
- Docker or BuildKit on a machine that can build the repository and push images to a container registry.
- A registry accessible to every Kubernetes node, such as GHCR or Docker Hub. If the registry is private, create an image pull secret in the `portfolio` namespace.
- An Ingress controller. The provided Ingress assumes the community `ingress-nginx` controller and `ingressClassName: nginx`. If your cluster uses a different controller, change the class and TLS annotations to its configuration.
- A DNS name (for example `portfolio.example.com`) whose A/AAAA or CNAME record points to the Ingress controller's external IP/hostname.
- A TLS certificate for that hostname, managed by cert-manager or provided as a Kubernetes TLS secret named `portfolio-tls`.
- Supabase project URL and anon/publishable key if the admin editor should publish projects.
- Firewall rules that allow inbound TCP `80` and `443` to the Ingress controller. The app itself is only exposed inside the cluster through a `ClusterIP` Service.

Before deploying, confirm `kubectl` points to the VPS cluster and identify its Ingress class:

```sh
kubectl config current-context
kubectl cluster-info
kubectl get nodes -L kubernetes.io/arch
kubectl get ingressclass
```

The node architecture must match the container image architecture. The Ingress class in `k8s/app.yaml` must match one listed by `kubectl get ingressclass`.

The Supabase values are embedded into the browser bundle at **image build time**; setting them as Kubernetes runtime environment variables will not configure this Vite application. They are public browser credentials, not secrets. Never use the Supabase service-role key in the frontend or Docker build.

### 1. Configure Supabase (optional)

If you want the `/admin` project editor:

1. For a new Supabase project, run [`supabase/schema.sql`](./supabase/schema.sql) and then [`supabase/project-gallery.sql`](./supabase/project-gallery.sql). If the portfolio schema is already installed, run only the gallery migration in the Supabase SQL editor.
2. Disable public sign-ups and create/invite your editor account. Give the account trusted app metadata `{"role":"admin"}`.
3. In Supabase Authentication URL settings, set the Site URL to `https://portfolio.example.com` and add `https://portfolio.example.com/**` to the redirect URL allow list.
4. Note the project URL and anon/publishable key. Do not copy the service-role key.

Without these values, the public portfolio still works using its built-in project list; the editor displays a setup message.

### 2. Build and push the container image

Replace the example registry/repository and image tag with values you control. Run from the repository root:

```sh
export IMAGE=ghcr.io/your-github-username/your-repository:1.0.0

docker login ghcr.io
docker build \
  --build-arg VITE_SUPABASE_URL=https://your-project.supabase.co \
  --build-arg VITE_SUPABASE_ANON_KEY=your-supabase-anon-key \
  -t "$IMAGE" .
docker push "$IMAGE"
```

Build for the architecture of your Kubernetes nodes. If, for example, you build on an ARM laptop and the VPS nodes are AMD64, build/push with `docker buildx build --platform linux/amd64 --push ...` instead.

Omit the two `--build-arg` options if you do not want to enable Supabase yet. For Docker Hub, use `docker login` and an image name like `your-dockerhub-user/karanja-portfolio:1.0.0`. Build and push a new tagged image each time you change the site; do not rely on reusing `latest`.

### 3. Set the image name and hostname

Edit [`k8s/app.yaml`](./k8s/app.yaml):

- Set the Deployment container `image` to the exact image you pushed.
- Replace both occurrences of `portfolio.example.com` with your real DNS name.
- Keep `ingressClassName: nginx` only if that is the Ingress class installed in your cluster.
- Keep `portfolio-tls` if you create/use a TLS secret with that name.

### 4. Set up image registry access (private images only)

If the image is private, create the namespace and an image pull secret. Use your registry credentials or a narrowly scoped registry token:

```sh
kubectl apply -f k8s/namespace.yaml
kubectl -n portfolio create secret docker-registry registry-credentials \
  --docker-server=ghcr.io \
  --docker-username=YOUR_REGISTRY_USER \
  --docker-password=YOUR_SCOPED_REGISTRY_TOKEN
```

Add the following to the Deployment pod spec in `k8s/app.yaml`, alongside `automountServiceAccountToken`:

```yaml
imagePullSecrets:
  - name: registry-credentials
```

For a public image, skip this step.

### 5. Configure HTTPS and DNS

The Ingress expects a TLS secret named `portfolio-tls`. If cert-manager is installed, add your installed issuer annotation, for example:

```yaml
metadata:
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt-prod
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
```

If you manage certificates yourself, create the TLS secret in the same namespace before applying the Ingress:

```sh
kubectl -n portfolio create secret tls portfolio-tls \
  --cert=/path/to/fullchain.pem \
  --key=/path/to/privkey.pem
```

Point your domain's DNS record at the Ingress controller's external IP/hostname. If there is no Ingress controller, install one or use the Service type supported by your VPS provider; the provided Ingress will not publish a route by itself.

### 6. Deploy and verify

```sh
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/app.yaml

kubectl -n portfolio rollout status deployment/portfolio
kubectl -n portfolio get pods,service,ingress
```

When DNS and HTTPS are ready, open:

- `https://portfolio.example.com/` — public portfolio
- `https://portfolio.example.com/Blog.html` — project archive
- `https://portfolio.example.com/admin` — project editor (requires Supabase setup)

For a quick cluster-only check before DNS/TLS is ready, run `kubectl -n portfolio port-forward service/portfolio 8080:80` and visit `http://127.0.0.1:8080/`.

### Updating the site

Build and push a new versioned image tag, update `image:` in `k8s/app.yaml`, and apply it:

```sh
docker build -t ghcr.io/your-github-username/your-repository:1.0.1 .
docker push ghcr.io/your-github-username/your-repository:1.0.1
kubectl apply -f k8s/app.yaml
kubectl -n portfolio rollout status deployment/portfolio
```