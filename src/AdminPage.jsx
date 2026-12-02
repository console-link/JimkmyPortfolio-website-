import { useEffect, useState } from 'react'
import { supabase, supabaseConfigError } from './lib/supabase.js'

const emptyProject = {
  title: '',
  slug: '',
  summary: '',
  category: 'Cloud platforms',
  imageUrl: '',
  technologies: '',
  details: '',
  projectUrl: '',
  sourceUrl: '',
  published: true,
  featured: false,
}

const categories = ['Cloud platforms', 'Software', 'IT solutions', 'Automation']

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function safeUrl(value) {
  const trimmed = value.trim()
  if (!trimmed) return ''

  const url = new URL(trimmed)
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error('Links must use http:// or https://.')
  }
  return url.toString()
}

function projectFromRow(row) {
  return {
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    category: row.category,
    imageUrl: row.image_url ?? '',
    technologies: (row.technologies ?? []).join(', '),
    details: row.details ?? '',
    projectUrl: row.project_url ?? '',
    sourceUrl: row.source_url ?? '',
    published: row.published,
    featured: row.featured,
  }
}

export default function AdminPage({ session, onSignOut }) {
  const [projects, setProjects] = useState([])
  const [form, setForm] = useState(emptyProject)
  const [imageFile, setImageFile] = useState(null)
  const [editingId, setEditingId] = useState('')
  const [loading, setLoading] = useState(Boolean(supabase))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const isAdmin = session?.user?.app_metadata?.role === 'admin'

  async function loadProjects() {
    if (!supabase) return false
    setLoading(true)
    setMessage('')
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })

    setLoading(false)
    if (error) {
      setMessage(`Could not load projects: ${error.message}`)
      return false
    }
    setProjects(data ?? [])
    return true
  }

  useEffect(() => {
    if (isAdmin) loadProjects()
  }, [isAdmin])

  function updateField(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function editProject(project) {
    setEditingId(project.id)
    setForm(projectFromRow(project))
    setImageFile(null)
    setMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId('')
    setForm(emptyProject)
    setImageFile(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!supabase) return

    if (imageFile && !imageFile.type.startsWith('image/')) {
      setMessage('Choose an image file for the project cover.')
      return
    }
    if (imageFile && imageFile.size > 5 * 1024 * 1024) {
      setMessage('Project cover images must be 5 MB or smaller.')
      return
    }

    let projectUrl
    let sourceUrl
    try {
      projectUrl = safeUrl(form.projectUrl)
      sourceUrl = safeUrl(form.sourceUrl)
      if (form.imageUrl.trim()) safeUrl(form.imageUrl)
    } catch (error) {
      setMessage(error.message)
      return
    }

    setSaving(true)
    setMessage('')
    let uploadedPath = ''
    let imageUrl = form.imageUrl.trim()

    try {
      if (imageFile) {
        const safeFileName = imageFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')
        uploadedPath = `${crypto.randomUUID()}-${safeFileName}`
        const { data: upload, error: uploadError } = await supabase.storage
          .from('project-images')
          .upload(uploadedPath, imageFile, { contentType: imageFile.type, upsert: false })
        if (uploadError) throw uploadError
        imageUrl = supabase.storage.from('project-images').getPublicUrl(upload.path).data.publicUrl
      }

      const payload = {
        title: form.title.trim(),
        slug: slugify(form.slug || form.title),
        summary: form.summary.trim(),
        category: form.category,
        image_url: imageUrl || null,
        technologies: form.technologies.split(',').map((item) => item.trim()).filter(Boolean),
        details: form.details.trim(),
        project_url: projectUrl || null,
        source_url: sourceUrl || null,
        published: form.published,
        featured: form.featured,
      }

      const result = editingId
        ? await supabase.from('projects').update(payload).eq('id', editingId)
        : await supabase.from('projects').insert(payload)
      if (result.error) throw result.error

      const successMessage = editingId ? 'Project updated.' : payload.published ? 'Project published.' : 'Draft saved.'
      resetForm()
      if (await loadProjects()) setMessage(successMessage)
    } catch (error) {
      if (uploadedPath) {
        const { error: cleanupError } = await supabase.storage.from('project-images').remove([uploadedPath])
        if (cleanupError) {
          setMessage(`${error.message} The uploaded image could not be removed: ${cleanupError.message}`)
          setSaving(false)
          return
        }
      }
      setMessage(`Could not save project: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  async function deleteProject(project) {
    if (!supabase || !window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return
    setMessage('')
    const { error } = await supabase.from('projects').delete().eq('id', project.id)
    if (error) {
      setMessage(`Could not delete project: ${error.message}`)
      return
    }
    if (await loadProjects()) setMessage('Project deleted.')
    if (editingId === project.id) resetForm()
  }

  if (supabaseConfigError || !supabase) {
    return (
      <AdminShell>
        <StatusPage
          title="Connect Supabase to publish"
          message={supabaseConfigError || 'Add your Supabase project URL and anon key to enable project publishing.'}
        />
      </AdminShell>
    )
  }

  if (!session) {
    return (
      <AdminShell>
        <section className="admin-panel">
          <p className="eyebrow">Private workspace</p>
          <h1>Project editor</h1>
          <p className="muted">Sign in with the portfolio admin account to create, edit, or publish projects.</p>
          <LoginForm />
        </section>
      </AdminShell>
    )
  }

  if (!isAdmin) {
    return (
      <AdminShell>
        <StatusPage
          title="Admin access required"
          message="This account does not have the admin role. Ask the Supabase project owner to grant the admin role in app metadata."
          onSignOut={onSignOut}
        />
      </AdminShell>
    )
  }

  return (
    <AdminShell onSignOut={onSignOut}>
      <section className="admin-panel">
        <div className="admin-heading">
          <div>
            <p className="eyebrow">Private workspace</p>
            <h1>{editingId ? 'Edit project' : 'Publish a project'}</h1>
          </div>
          <a className="button button--quiet" href="/#projects">View portfolio</a>
        </div>
        <p className="muted">New posts are saved in Supabase. Unpublished drafts stay out of the public portfolio.</p>

        <form className="admin-form" onSubmit={handleSubmit}>
          <label>
            Project title
            <input name="title" value={form.title} onChange={updateField} required maxLength={120} />
          </label>
          <label>
            URL slug
            <input name="slug" value={form.slug} onChange={updateField} placeholder={slugify(form.title) || 'generated-from-title'} />
          </label>
          <label className="form-wide">
            Short description
            <textarea name="summary" value={form.summary} onChange={updateField} required rows="3" maxLength={320} />
          </label>
          <label>
            Category
            <select name="category" value={form.category} onChange={updateField}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label>
            Technologies (comma separated)
            <input name="technologies" value={form.technologies} onChange={updateField} placeholder="Kubernetes, Docker, Python" />
          </label>
          <label className="form-wide">
            Project details
            <textarea name="details" value={form.details} onChange={updateField} rows="8" placeholder="Describe the problem, implementation, and outcome." />
          </label>
          <label className="form-wide">
            Cover image URL (optional)
            <input name="imageUrl" type="url" value={form.imageUrl} onChange={updateField} placeholder="https://…" />
          </label>
          <label className="form-wide">
            Or upload a cover image
            <input type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} />
          </label>
          <label>
            Live project URL (optional)
            <input name="projectUrl" type="url" value={form.projectUrl} onChange={updateField} placeholder="https://…" />
          </label>
          <label>
            Source code URL (optional)
            <input name="sourceUrl" type="url" value={form.sourceUrl} onChange={updateField} placeholder="https://github.com/…" />
          </label>
          <label className="check-label">
            <input name="published" type="checkbox" checked={form.published} onChange={updateField} />
            Publish on the public portfolio
          </label>
          <label className="check-label">
            <input name="featured" type="checkbox" checked={form.featured} onChange={updateField} />
            Feature this project first
          </label>
          <div className="form-actions form-wide">
            <button className="button" type="submit" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Save project'}</button>
            {editingId && <button className="button button--quiet" type="button" onClick={resetForm}>Cancel editing</button>}
          </div>
          {message && <p className="form-message form-wide" role="status">{message}</p>}
        </form>
      </section>

      <section className="admin-list">
        <div className="admin-heading">
          <div><p className="eyebrow">Content library</p><h2>Your projects</h2></div>
          <button className="button button--quiet" type="button" onClick={loadProjects}>Refresh</button>
        </div>
        {loading ? <p className="muted">Loading projects…</p> : projects.length === 0 ? <p className="muted">No CMS projects yet. Add a project using the form above.</p> : (
          <div className="admin-project-list">
            {projects.map((project) => (
              <article className="admin-project-row" key={project.id}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.published ? 'Published' : 'Draft'} · {project.category}</p>
                </div>
                <div className="form-actions">
                  <button className="button button--quiet" type="button" onClick={() => editProject(project)}>Edit</button>
                  <button className="button button--danger" type="button" onClick={() => deleteProject(project)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
        {message && <p className="form-message" role="status">{message}</p>}
      </section>
    </AdminShell>
  )
}

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function signIn(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (authError) setError(`Sign-in failed: ${authError.message}`)
  }

  return (
    <form className="admin-form login-form" onSubmit={signIn}>
      <label>Email<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
      <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
      <button className="button" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      {error && <p className="form-message" role="alert">{error}</p>}
    </form>
  )
}

function AdminShell({ children, onSignOut }) {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="/">James</a>
        <nav className="site-nav">
          <a href="/">Portfolio</a>
          <a href="/Blog.html">Project archive</a>
          {onSignOut && <button className="text-button" type="button" onClick={onSignOut}>Sign out</button>}
        </nav>
      </header>
      <main className="admin-main">{children}</main>
    </>
  )
}

function StatusPage({ title, message, onSignOut }) {
  return (
    <section className="admin-panel status-panel">
      <p className="eyebrow">Project publishing</p>
      <h1>{title}</h1>
      <p className="muted">{message}</p>
      {onSignOut && <button className="button button--quiet" type="button" onClick={onSignOut}>Sign out</button>}
    </section>
  )
}
