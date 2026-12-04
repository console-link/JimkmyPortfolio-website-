export const skillGroups = [
  {
    title: 'Cloud platforms',
    icon: 'uil-cloud',
    skills: ['AWS', 'Oracle Cloud (OCI)', 'OCI IAM & OIC', 'OCI AI Agents', 'Oracle Fusion HCM, ERP & SCM', 'Red Hat OpenShift'],
  },
  {
    title: 'Containers & orchestration',
    icon: 'uil-server-network',
    skills: ['Kubernetes', 'OpenShift', 'K3s', 'Docker & multi-stage builds', 'YAML manifests', 'Deployments, Services & Routes', 'Health probes, resource limits & private registries'],
  },
  {
    title: 'Networking & security',
    icon: 'uil-shield-check',
    skills: ['VPN tunnelling & secure ingress', 'TCP/IP, DNS & SSL/TLS', 'LAN/WAN', 'Nginx & Apache', 'OpenShift OAuth', 'Namespace access control & access reviews'],
  },
  {
    title: 'Automation & CI/CD',
    icon: 'uil-brackets-curly',
    skills: ['Python, Bash, JavaScript, C & SQL', 'Jenkins', 'GitLab CI/CD & Git', 'Development-to-production workflows', 'GitHub Copilot for scripting & documentation'],
  },
  {
    title: 'Operations & observability',
    icon: 'uil-chart-line',
    skills: ['Grafana, Prometheus & ELK stack', 'RHEL, Ubuntu/Debian & Windows Server', 'VMware & bare-metal server management', 'SailPoint ISC & JML', 'Oracle E-Business Suite 12.2.10', 'ServiceNow, WHMCS & Jira'],
  },
]

export const experiences = [
  {
    company: 'Safaricom PLC',
    role: 'Cloud and Platform Engineer',
    date: 'September 2026 — Present',
    location: 'Nairobi, Kenya',
    summary: "Operate Kubernetes and OpenShift platforms supporting Kenya's Sovereign Cloud initiatives across hybrid and multi-cloud environments.",
    highlights: [
      'Manage Kubernetes cluster infrastructure and provision, deploy, and scale enterprise workloads on Red Hat OpenShift and Docker.',
      'Maintain and troubleshoot Jenkins pipelines, using Git and GitLab to move version-controlled changes safely from development to production.',
      'Manage bare-metal and virtual servers, host provisioning, planned maintenance, and equipment/cluster inventory.',
      'Administer RHEL systems, triage production incidents, patch hosts, and verify configuration fixes.',
      'Own infrastructure incidents through resolution or escalation, keeping stakeholders informed until recovery is confirmed.',
      'Maintain team runbooks and validate AI-assisted scripts and documentation in a test environment before production.',
    ],
  },
  {
    company: 'Safaricom PLC',
    role: 'Oracle EBS Functional / Support Analyst',
    date: 'June 2026 — September 2026',
    location: 'Nairobi, Kenya',
    summary: 'Supported identity governance and Oracle E-Business Suite across Finance, HR, and Supply Chain operations.',
    highlights: [
      'Managed Joiner-Mover-Leaver provisioning with SailPoint Identity Security Cloud across hybrid and cross-cloud environments.',
      'Worked with technical teams to onboard and integrate multi-cloud applications into SailPoint Identity Governance.',
      'Monitored Oracle EBS 12.2.10 across 18 tier-2 Finance, SCM, and HCM modules.',
      'Resolved business-unit incidents, performed root-cause analysis, and supported ERP transformation and containerization initiatives.',
      'Tracked work and sprint planning in Jira and collaborated in daily standups.',
    ],
  },
  {
    company: 'Truehost Cloud',
    role: 'Technical Support Intern',
    date: 'March 2026 — June 2026',
    location: 'Remote · 24/7 support',
    summary: 'Resolved web hosting, VPS, and cPanel/WHM incidents for global clients across chat, tickets, and phone.',
    highlights: [
      'Troubleshot DNS, SSL/TLS, database, email-routing, and WordPress issues to minimize downtime.',
      'Handled client onboarding, site migrations, domain transfers, and initial hosting configuration.',
      'Escalated complex server issues to system administrators in support of a 99.9% uptime standard.',
    ],
  },
  {
    company: 'Potterhouse School and Kindergarten',
    role: 'Industrial Attachment — IT Support Attaché',
    date: 'September 2025 — November 2025',
    location: 'Nairobi, Kenya',
    summary: 'Supported school-wide end-user systems, connectivity, helpdesk operations, and endpoint security.',
    highlights: [
      'Installed and maintained desktops, printers, scanners, and other end-user hardware and software.',
      'Supported LAN, Wi-Fi, routers, switches, and access points, troubleshooting connectivity issues.',
      'Logged support actions and resolution times and maintained ICT equipment and software licence inventories.',
      'Applied antivirus and endpoint protection updates and supported safe password and acceptable-use practices.',
    ],
  },
]

export const education = [
  {
    school: 'KCA University',
    qualification: 'Bachelor of Science in Information Technology',
    date: 'Graduated November 2025',
    result: 'Second Class Honours (Upper Division)',
  },
  {
    school: 'Kalou High School',
    qualification: 'Kenya Certificate of Secondary Education (KCSE)',
    date: '2015 — 2018',
    result: 'Mean Grade: C+',
  },
]

export const competencies = [
  'Multi-cloud & hybrid environments',
  'Kubernetes & OpenShift',
  'Docker',
  'VPN & network configuration',
  'Automation scripting',
  'CI/CD',
  'Monitoring & observability',
  'Linux administration',
  'Incident management',
  'Root-cause analysis',
  'Problem solving',
  'Technical documentation',
]

export const featuredProjects = [
  {
    slug: 'two-node-kubernetes-platform',
    title: 'Two-Node Kubernetes Platform & GitOps Delivery',
    summary: 'A self-hosted two-node Kubernetes cluster with a private registry, operational dashboards, Ansible automation, and GitHub-to-Argo CD delivery.',
    category: 'Platform engineering',
    imageUrl: '/images/kubernetes-platform/headlamp.png',
    galleryImages: [
      { src: '/images/kubernetes-platform/headlamp.png', alt: 'Headlamp overview of the Kubernetes cluster, node readiness, and workload events.', wide: true },
      { src: '/images/kubernetes-platform/okd-console.png', alt: 'OKD console showing Kubernetes workloads in a familiar OpenShift-style interface.', wide: true },
      { src: '/images/kubernetes-platform/argocd.png', alt: 'Argo CD application view showing the console deployment and its Kubernetes resources.', wide: true },
      { src: '/images/kubernetes-platform/harbor.png', alt: 'Harbor registry projects used to store and distribute container images.', wide: true },
      { src: '/images/kubernetes-platform/semaphore.png', alt: 'Semaphore history for Ansible automation runs against the lab nodes.', wide: true },
      { src: '/images/kubernetes-platform/github-actions.png', alt: 'GitHub Actions build-and-deploy workflow runs.', wide: true },
    ],
    technologies: ['Kubernetes', 'Ansible', 'GitHub Actions', 'Harbor', 'Argo CD', 'Semaphore', 'Headlamp', 'Traefik'],
    details: 'Bootstrapped a two-node Kubernetes lab with a master node and a consoleserver node, then connected the cluster to public DNS and Traefik ingress so its services could be reached by hostname. Headlamp provides a compact operations dashboard, while an OKD-based web console gives workloads a familiar OpenShift-style interface.\n\nBuilt a GitOps delivery path around GitHub Actions, Harbor, and Argo CD. A push to GitHub triggers an image build tagged with the source commit SHA and publishes it to Harbor. The workflow then updates the image tag in the deployment manifests; Argo CD watches that Git repository and synchronizes the desired state into the cluster. I verified the chain by matching the Harbor image tag to the CronJob image applied by Argo CD.\n\nAdded Semaphore as a UI for running and reviewing Ansible automation, including task templates, inventories, and run history. The combination supports repeatable node checks and operational tasks alongside declarative application delivery.\n\nA key troubleshooting lesson was that Harbor registry components placed on different nodes could lose image-upload streams across the lab network. I aligned the Harbor workloads and their local-path storage on the master node, after which the registry components were healthy together and the built image was available for GitOps sync. I also traced a TLS conflict between Harbor chart-managed certificates and Traefik termination, highlighting the need to keep DNS, ingress hostnames, certificate ownership, and registry client trust consistent.',
    legacyUrl: '/Blog.html#modal13',
    published: true,
    featured: true,
  },
  {
    slug: 'multiportal-cluster-project',
    title: 'Multiportal Cluster Project',
    summary: 'A centralized view of application deployments across OpenShift clusters, with health, pod status, and direct console links.',
    category: 'Cloud platforms',
    imageUrl: '',
    technologies: ['OpenShift', 'Kubernetes', 'Docker', 'Nginx', 'Jenkins'],
    details: 'Designed and built a centralized platform giving teams a single view of application deployments across multiple OpenShift clusters. It surfaces cluster inventory, deployment health, replica availability, pod status, and direct OpenShift console links.\n\nContainerized with Docker and Nginx, automated through Jenkins CI/CD, and deployed to OpenShift using Deployments, Services, Routes, health probes, resource limits, and a private registry.\n\nMulti-cluster collection degrades gracefully when a cluster is unreachable, with per-cluster health visibility and on-demand refresh. OpenShift OAuth and backend API authorization enforce namespace-level access controls and access reviews.',
    projectUrl: '',
    sourceUrl: '',
    legacyUrl: '/Blog.html#modal12',
    published: true,
    featured: true,
  },
  {
    slug: 'school-it-ticketing-system',
    title: 'School IT Ticketing System',
    summary: 'A Flask helpdesk application for school IT requests and SLA-focused issue resolution.',
    category: 'Software',
    imageUrl: '/images/Ticketing%20system.PNG',
    technologies: ['Python', 'Flask', 'SQL'],
    details: 'A web-based helpdesk application for managing school IT support requests and helping teams track incidents through resolution.',
    legacyUrl: '/Blog.html#modal8',
    published: true,
  },
  {
    slug: 'cctv-ai-system',
    title: 'CCTV AI System',
    summary: 'An AI-assisted security monitoring concept using computer vision and alerting.',
    category: 'Software',
    imageUrl: '/images/cctv-a-s.PNG',
    technologies: ['Python', 'Computer Vision', 'AI'],
    details: 'A security monitoring solution built around camera feeds, computer-vision features, and alerting integrations.',
    legacyUrl: '/Blog.html#modal4',
    published: true,
  },
  {
    slug: 'agriexpert-system',
    title: 'Agriexpert System',
    summary: 'A rule-based expert system that provides agricultural guidance to smallholder farmers in Kenya.',
    category: 'Software',
    imageUrl: '/images/agriexpert1.png',
    technologies: ['Expert systems', 'Web application'],
    details: 'A rule-based system designed to make practical agricultural guidance more accessible to smallholder farmers.',
    legacyUrl: '/Blog.html#modal3',
    published: true,
  },
  {
    slug: 'ubuntu-home-lab-monitoring',
    title: 'Ubuntu Home-Lab Monitoring',
    summary: 'A containerized monitoring stack for Ubuntu Server using Prometheus, Node Exporter, and Grafana.',
    category: 'IT solutions',
    imageUrl: '/images/sre-stackimage.PNG',
    technologies: ['Ubuntu', 'Docker', 'Prometheus', 'Grafana'],
    details: 'A lightweight monitoring solution with system metrics, dashboards, automated diagnostics, and alerting for a home lab.',
    legacyUrl: '/Blog.html#modal6',
    published: true,
  },
  {
    slug: 'homelab-orchestrator',
    title: 'Homelab Orchestrator',
    summary: 'An automated SRE monitoring stack featuring Prometheus, Grafana, and Elasticsearch with Ansible.',
    category: 'IT solutions',
    imageUrl: '/images/sre%20flowchart.PNG',
    technologies: ['Ansible', 'Docker', 'Prometheus', 'Grafana', 'Elasticsearch'],
    details: 'An infrastructure-as-code project to deploy and operate a monitoring and service-management stack for homelab environments.',
    legacyUrl: '/Blog.html#modal5',
    published: true,
  },
  {
    slug: 'agriconnect',
    title: 'Agriconnect',
    summary: 'A digital ecosystem connecting farmers and markets through real-time information.',
    category: 'Software',
    imageUrl: '/images/Agriconnect.png',
    technologies: ['JavaScript', 'Web application'],
    details: 'A digital ecosystem designed to bridge the gap between farmers and markets through real-time data.',
    legacyUrl: '/Blog.html#modal7',
    published: true,
  },
  {
    slug: 'missing-person-locator',
    title: 'Missing Person Locator',
    summary: 'A community-focused portal concept for reporting missing persons and sharing location information.',
    category: 'Software',
    imageUrl: '',
    technologies: ['Python', 'Flask', 'Geolocation'],
    details: 'A community-driven portal designed to help people report and follow missing-person cases.',
    legacyUrl: '/Blog.html#modal10',
    published: true,
  },
  {
    slug: 'ubuntu-dev-manager',
    title: 'Ubuntu Dev Manager',
    summary: 'A utility concept for managing Linux development environments on Ubuntu workstations.',
    category: 'IT solutions',
    imageUrl: '/images/ubuntudev1.PNG',
    technologies: ['Ubuntu', 'Linux', 'Automation'],
    details: 'A specialized utility focused on managing and streamlining development environments on Ubuntu.',
    legacyUrl: '/Blog.html#modal9',
    published: true,
  },
  {
    slug: 'archidetect',
    title: 'Archidetect',
    summary: 'An AI-assisted CLI tool for diagnosing Arch Linux errors with local LLMs through Ollama.',
    category: 'IT solutions',
    imageUrl: '/images/archidetect.jpg',
    technologies: ['Arch Linux', 'CLI', 'Ollama'],
    details: 'A command-line diagnostic tool that uses local language models to help investigate Arch Linux errors.',
    legacyUrl: '/Blog.html#modal11',
    published: true,
  },
]

export function mergeProjects(remoteProjects = []) {
  const projectsBySlug = new Map(featuredProjects.map((project) => [project.slug, project]))

  for (const project of remoteProjects) {
    projectsBySlug.set(project.slug, { ...projectsBySlug.get(project.slug), ...project })
  }

  return [...projectsBySlug.values()]
    .filter((project) => project.published)
    .sort((left, right) => Number(Boolean(right.featured)) - Number(Boolean(left.featured)))
}
