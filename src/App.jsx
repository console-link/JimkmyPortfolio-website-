import { useEffect, useMemo, useRef, useState } from 'react'
import AdminPage from './AdminPage.jsx'
import {
  competencies,
  education,
  experiences,
  featuredProjects,
  mergeProjects,
  skillGroups,
} from './data/portfolio.js'
import { supabase, supabaseConfigError } from './lib/supabase.js'

const summary =
  "Cloud Engineer running Kubernetes and OpenShift workloads across hybrid and multi-cloud environments for Kenya's Sovereign Cloud. Hands-on with AWS and Oracle Cloud, VPN and secure network configuration, Docker, and Python/Bash automation. Builds CI/CD pipelines with Jenkins and GitLab, monitors platforms with Grafana, Prometheus, and ELK, and brings strong troubleshooting and root-cause analysis skills from 24/7 support environments."

function validExternalUrl(value) {
  if (!value) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : ''
  } catch {
    return ''
  }
}

export default function App() {
  const [session, setSession] = useState(null)
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)
  const [remoteProjects, setRemoteProjects] = useState([])
  const [projectError, setProjectError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isAdminRoute = window.location.pathname.replace(/\/+$/, '') === '/admin'

  useEffect(() => {
    if (!supabase) return undefined

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        setProjectError(`Could not restore the admin session: ${error.message}`)
        return
      }
      setSession(data.session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase) return undefined
    let active = true

    supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setProjectError(`Showing portfolio projects without CMS updates: ${error.message}`)
          return
        }
        setRemoteProjects(data ?? [])
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!activeProject) return undefined
    function closeOnEscape(event) {
      if (event.key === 'Escape') setActiveProject(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [activeProject])

  const allProjects = useMemo(() => mergeProjects(remoteProjects), [remoteProjects])
  const projectCategories = useMemo(
    () => ['All', ...new Set(allProjects.map((project) => project.category).filter(Boolean))],
    [allProjects],
  )
  const visibleProjects = filter === 'All'
    ? allProjects
    : allProjects.filter((project) => project.category === filter)

  async function signOut() {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) setProjectError(`Could not sign out: ${error.message}`)
  }

  if (isAdminRoute) return <AdminPage session={session} onSignOut={signOut} />

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="James home">James</a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <i className={`uil ${mobileMenuOpen ? 'uil-times' : 'uil-bars'}`} aria-hidden="true" />
        </button>
        <nav className={`site-nav${mobileMenuOpen ? ' site-nav--open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Expertise</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Let's talk <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Cloud engineer <span className="eyebrow-divider">/</span> Nairobi, Kenya</p>
            <h1>James</h1>
            <p className="hero-role">Kubernetes &amp; OpenShift <span>·</span> AWS &amp; OCI <span>·</span> VPN &amp; Networking <span>·</span> Automation</p>
            <p className="hero-summary">{summary}</p>
            <div className="hero-actions">
              <a className="button" href="#projects">Explore my work <i className="uil uil-arrow-down-right" aria-hidden="true" /></a>
              <a className="text-link" href="mailto:karanja.thanju12@gmail.com">karanja.thanju12@gmail.com <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
            </div>
            <div className="hero-links">
              <a href="https://github.com/console-link" target="_blank" rel="noreferrer"><i className="uil uil-github" aria-hidden="true" /> GitHub</a>
              <a href="https://www.linkedin.com/in/james-karanja-a24721268/" target="_blank" rel="noreferrer"><i className="uil uil-linkedin" aria-hidden="true" /> LinkedIn</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Profile photograph">
            <div className="hero-image-frame">
              <img src="/images/j2.jpg" alt="James" />
            </div>
            <div className="hero-orbit hero-orbit--one" />
            <div className="hero-orbit hero-orbit--two" />
            <div className="hero-card">
              <span className="hero-card-icon"><i className="uil uil-server-network" aria-hidden="true" /></span>
              <span><strong>Cloud-native</strong><small>Hybrid infrastructure</small></span>
              <span className="hero-card-arrow"><i className="uil uil-arrow-up-right" aria-hidden="true" /></span>
            </div>
            <span className="hero-coordinate">01°17′S 36°49′E</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-section section-wrap" id="about">
          <SectionHeading index="01" title="Built for the" accent="real world." label="Profile" />
          <div className="intro-content">
            <p className="intro-statement">I build and run platforms that teams can <span>count on.</span></p>
            <div className="intro-details">
              <p>From container platforms to business-critical ERP systems, I enjoy making complex infrastructure reliable, observable, and easier to operate. My experience spans multi-cloud engineering, production support, identity governance, and user-focused troubleshooting.</p>
              <div className="intro-stats">
                <div><strong>24/7</strong><span>Support operations</span></div>
                <div><strong>Hybrid</strong><span>Cloud environments</span></div>
                <div><strong>Full cycle</strong><span>Build to production</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="expertise-section section-wrap" id="skills">
          <SectionHeading index="02" title="The tools behind" accent="reliable systems." label="Technical expertise" />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon"><i className={`uil ${group.icon}`} aria-hidden="true" /></span>
                  <span className="card-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="competencies">
            <span className="eyebrow">Core competencies</span>
            <div className="competency-list">
              {competencies.map((competency) => <span className="competency-tag" key={competency}>{competency}</span>)}
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <SectionHeading index="03" title="Experience shaped by" accent="ownership." label="Professional journey" />
          <div className="timeline">
            {experiences.map((experience, index) => (
              <article className="timeline-item" key={`${experience.company}-${experience.role}`}>
                <div className="timeline-marker"><span>0{index + 1}</span></div>
                <div className="timeline-card">
                  <div className="timeline-topline">
                    <span className="eyebrow">{experience.date}</span>
                    <span className="timeline-location"><i className="uil uil-map-marker" aria-hidden="true" /> {experience.location}</span>
                  </div>
                  <h3>{experience.role}</h3>
                  <p className="timeline-company">{experience.company}</p>
                  <p className="timeline-summary">{experience.summary}</p>
                  <ul className="timeline-highlights">
                    {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="education-section section-wrap">
          <div className="education-heading">
            <SectionHeading index="04" title="Learning that" accent="keeps going." label="Education" />
          </div>
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.school}>
                <span className="education-icon"><i className="uil uil-graduation-cap" aria-hidden="true" /></span>
                <div>
                  <p className="eyebrow">{item.date}</p>
                  <h3>{item.qualification}</h3>
                  <p>{item.school}</p>
                  <span className="education-result">{item.result}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <div className="projects-heading">
            <SectionHeading index="05" title="Selected work." accent="" label="Projects" />
            <p>Platform engineering, automation, and practical tools built to solve real problems.</p>
          </div>
          <div className="project-filters" aria-label="Filter projects">
            {projectCategories.map((category) => (
              <button
                className={filter === category ? 'filter-chip filter-chip--active' : 'filter-chip'}
                type="button"
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {projectError && <p className="cms-notice" role="status">{projectError}</p>}
          {supabaseConfigError && <p className="cms-notice" role="status">Project editor setup: {supabaseConfigError}</p>}
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard project={project} index={index} onOpen={setActiveProject} key={project.slug} />
            ))}
          </div>
          <a className="archive-link" href="/Blog.html">Explore the full project archive <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-copy">
              <p className="eyebrow">06 / Get in touch</p>
              <h2>Let's build something <span>reliable.</span></h2>
              <p>Open to cloud engineering and platform operations opportunities, technical conversations, and interesting infrastructure challenges.</p>
              <a className="button button--light" href="mailto:karanja.thanju12@gmail.com">Start a conversation <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
            </div>
            <div className="contact-details">
              <a href="mailto:karanja.thanju12@gmail.com"><span>Email</span>karanja.thanju12@gmail.com<i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
              <a href="tel:+254717655416"><span>Phone</span>+254 717 655 416<i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/james-karanja-a24721268/" target="_blank" rel="noreferrer"><span>LinkedIn</span>James Karanja<i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
              <a href="https://github.com/console-link" target="_blank" rel="noreferrer"><span>GitHub</span>console-link<i className="uil uil-arrow-up-right" aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">James</a>
        <p>Cloud Engineer · Kubernetes &amp; OpenShift · AWS &amp; OCI</p>
        <div><a href="/Blog.html">Project archive</a><a href="/admin">Project editor</a></div>
        <span>© {new Date().getFullYear()} James</span>
      </footer>

      {activeProject && <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />}
    </>
  )
}

function SectionHeading({ index, title, accent, label }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span>{index}</span><span className="section-line" /><span>{label}</span></div>
      <h2>{title} {accent && <span>{accent}</span>}</h2>
    </div>
  )
}

function ProjectCard({ project, index, onOpen }) {
  const projectUrl = validExternalUrl(project.project_url || project.projectUrl)
  const sourceUrl = validExternalUrl(project.source_url || project.sourceUrl)
  const legacyUrl = project.legacyUrl || project.legacy_url

  return (
    <article className={`project-card${project.featured ? ' project-card--featured' : ''}`}>
      <button className="project-card-main" type="button" onClick={() => onOpen(project)} aria-label={`Read about ${project.title}`}>
        <div className="project-image">
          {project.imageUrl || project.image_url
            ? <img src={project.imageUrl || project.image_url} alt="" loading="lazy" />
            : <span className="project-placeholder"><i className="uil uil-server-network" aria-hidden="true" /></span>}
          <span className="project-number">0{index + 1}</span>
          {project.featured && <span className="featured-label">Featured</span>}
        </div>
        <div className="project-card-content">
          <div className="project-card-meta"><span>{project.category}</span><i className="uil uil-arrow-up-right" aria-hidden="true" /></div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="technology-list">
            {(project.technologies ?? []).slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
      </button>
      <div className="project-actions">
        {legacyUrl && <a href={legacyUrl}>Project details <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>}
        {projectUrl && <a href={projectUrl} target="_blank" rel="noreferrer">Live project <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>}
        {sourceUrl && <a href={sourceUrl} target="_blank" rel="noreferrer">Source code <i className="uil uil-github" aria-hidden="true" /></a>}
      </div>
    </article>
  )
}

function ProjectDialog({ project, onClose }) {
  const projectUrl = validExternalUrl(project.project_url || project.projectUrl)
  const sourceUrl = validExternalUrl(project.source_url || project.sourceUrl)
  const details = project.details || ''
  const staticGallery = project.galleryImages || project.gallery_images || []
  const [gallery, setGallery] = useState([])
  const [galleryError, setGalleryError] = useState('')
  const [galleryLoading, setGalleryLoading] = useState(false)
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)
  const imageViewerCloseRef = useRef(null)
  const imageViewerOpenerRef = useRef(null)

  useEffect(() => {
    setGallery([])
    setGalleryError('')
    if (!supabase || !project.id) {
      setGalleryLoading(false)
      return undefined
    }
    let active = true
    setGalleryLoading(true)
    supabase
      .from('project_images')
      .select('storage_path, alt_text, sort_order')
      .eq('project_id', project.id)
      .order('sort_order')
      .order('created_at')
      .then(({ data, error }) => {
        if (!active) return
        if (error) {
          setGalleryError(`Could not load project images: ${error.message}`)
        } else {
          setGallery((data ?? []).map((image) => ({
            ...image,
            url: supabase.storage.from('project-images').getPublicUrl(image.storage_path).data.publicUrl,
          })))
        }
        setGalleryLoading(false)
      })
      .catch((error) => {
        if (!active) return
        setGalleryError(`Could not load project images: ${error.message}`)
        setGalleryLoading(false)
      })
    return () => {
      active = false
    }
  }, [project.id, project.title])

  const projectGallery = [
    ...staticGallery,
    ...gallery.map((image) => ({
      src: image.url,
      alt: image.alt_text,
      caption: image.alt_text,
      key: image.storage_path,
    })),
  ]

  useEffect(() => {
    if (selectedImageIndex === null) return undefined

    function handleGalleryKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopImmediatePropagation()
        setSelectedImageIndex(null)
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        event.stopImmediatePropagation()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        setSelectedImageIndex((index) => (index + direction + projectGallery.length) % projectGallery.length)
      }
    }

    window.addEventListener('keydown', handleGalleryKeyDown, true)
    return () => window.removeEventListener('keydown', handleGalleryKeyDown, true)
  }, [selectedImageIndex, projectGallery.length])

  useEffect(() => {
    if (selectedImageIndex === null) {
      imageViewerOpenerRef.current?.focus()
    } else {
      imageViewerCloseRef.current?.focus()
    }
  }, [selectedImageIndex])

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close project details"><i className="uil uil-times" aria-hidden="true" /></button>
        <p className="eyebrow">{project.category}</p>
        <h2 id="dialog-title">{project.title}</h2>
        <p className="dialog-summary">{project.summary}</p>
        <div className="technology-list">
          {(project.technologies ?? []).map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="dialog-details">
          {details.split(/\n\s*\n/).filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        {(galleryLoading || galleryError || projectGallery.length > 0) && (
          <section className="project-gallery" aria-label={`${project.title} project images`}>
            {galleryLoading && <p className="muted">Loading project images…</p>}
            {galleryError && <p className="gallery-error" role="status">{galleryError}</p>}
            {projectGallery.length > 0 && (
              <div className="project-gallery-grid">
                {projectGallery.map((image, index) => (
                  <figure key={image.key || image.src}>
                    <button
                      className="project-gallery-image-button"
                      type="button"
                      onClick={(event) => {
                        imageViewerOpenerRef.current = event.currentTarget
                        setSelectedImageIndex(index)
                      }}
                      aria-label={`View image ${index + 1} of ${projectGallery.length}${image.alt ? `: ${image.alt}` : ''}`}
                    >
                      <img
                        className={image.wide ? 'project-gallery-image--wide' : undefined}
                        src={image.src}
                        alt=""
                        loading="lazy"
                      />
                    </button>
                    {image.caption && <figcaption>{image.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}
        {selectedImageIndex !== null && projectGallery[selectedImageIndex] && (
          <div
            className="image-viewer-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedImageIndex(null)
            }}
          >
            <section className="image-viewer" role="dialog" aria-modal="true" aria-label="Project image viewer">
              <button
                className="image-viewer-close"
                ref={imageViewerCloseRef}
                type="button"
                onClick={() => setSelectedImageIndex(null)}
                aria-label="Close image viewer"
              >
                <i className="uil uil-times" aria-hidden="true" />
              </button>
              <button
                className="image-viewer-arrow image-viewer-arrow--previous"
                type="button"
                onClick={() => setSelectedImageIndex((index) => (index - 1 + projectGallery.length) % projectGallery.length)}
                aria-label="Previous image"
              >
                <i className="uil uil-angle-left-b" aria-hidden="true" />
              </button>
              <img
                className="image-viewer-image"
                src={projectGallery[selectedImageIndex].src}
                alt={projectGallery[selectedImageIndex].alt || ''}
              />
              <button
                className="image-viewer-arrow image-viewer-arrow--next"
                type="button"
                onClick={() => setSelectedImageIndex((index) => (index + 1) % projectGallery.length)}
                aria-label="Next image"
              >
                <i className="uil uil-angle-right-b" aria-hidden="true" />
              </button>
              <p className="image-viewer-count" aria-live="polite">
                {selectedImageIndex + 1} / {projectGallery.length}
                {projectGallery[selectedImageIndex].caption && ` · ${projectGallery[selectedImageIndex].caption}`}
              </p>
            </section>
          </div>
        )}
        <div className="dialog-actions">
          {projectUrl && <a className="button" href={projectUrl} target="_blank" rel="noreferrer">Visit project <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>}
          {sourceUrl && <a className="button button--quiet" href={sourceUrl} target="_blank" rel="noreferrer">Source code <i className="uil uil-github" aria-hidden="true" /></a>}
          {(project.legacyUrl || project.legacy_url) && <a className="text-link" href={project.legacyUrl || project.legacy_url}>Full archive entry <i className="uil uil-arrow-up-right" aria-hidden="true" /></a>}
        </div>
      </section>
    </div>
  )
}
