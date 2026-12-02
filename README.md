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

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in its SQL editor.
2. In Authentication, disable public sign-ups and create or invite the portfolio editor account.
3. In Authentication → Users, set that user's **app metadata** to `{"role":"admin"}`. Do not put this role in user-editable metadata.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` for local work and in the VPS build environment.
5. Build the site after setting those variables. The Supabase anon/publishable key is intended for browser use; the service-role key must never be added to this app.

The SQL policies allow public reads of published projects, but only authenticated users with the trusted `app_metadata.role = admin` claim can manage projects or upload project images.

## Build and VPS deployment

Run `npm run build`; Vite writes the static application to `dist/`. Serve the contents of `dist/` from the web root using Nginx or another static web server. Configure history fallback to `/index.html` so `/admin` opens the editor. `Blog.html`, the legacy styles/scripts, and project images are copied into `dist/` as static public assets.

Example Nginx location:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

Use `npm run preview` to smoke-test a production build locally.