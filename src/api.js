// Fully local, no backend. Data lives in /public/data/*.json (your data).
// (mapProfile / mapProject keep the same shape the cloned UI expects.)

// ---- formatting helpers (mirrors original) ----
export function formatDate(value) {
  if (!value) return 'Present'
  const s = String(value).trim()
  // a bare 4-digit year (e.g. "2026") -> show as-is
  if (/^\d{4}$/.test(s)) return s
  const d = new Date(value)
  if (isNaN(d.getTime())) return s || 'Present'
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

// ---- profile mapping (mirrors original `T2`) ----
export function mapProfile(t) {
  if (!t) return null
  return {
    id: t._id,
    name: t.name || 'Anonymous',
    alias: t.alias || '',
    headline: t.headline || '',
    shortHeadline: t.shortHeadline || '',
    role: t.role || '',
    shortBio: t.shortBio || '',
    description: t.description || '',
    email: t.email || '',
    phone: t.phone || '',
    location: t.location || '',
    resumeUrl: t.resumeUrl || '',
    githubUrl: t.githubUrl || '',
    linkedinUrl: t.linkedinUrl || '',
    portfolioUrl: t.portfolioUrl || '',
    profileImage: (typeof t.profileImage === 'string' ? t.profileImage : t.profileImage?.url) || '',
    skills: {
      frontend: t.skills?.frontend || [],
      backend: t.skills?.backend || [],
      database: t.skills?.database || [],
      devops: t.skills?.devops || [],
      other: t.skills?.other || [],
    },
    skillsRaw: t.skillsRaw || t.rawSkills || [],
    socialLinks: {
      github: t.socialLinks?.github || t.githubUrl || '',
      linkedin: t.socialLinks?.linkedin || t.linkedinUrl || '',
      instagram: t.socialLinks?.instagram || '',
      youtube: t.socialLinks?.youtube || '',
      twitter: t.socialLinks?.twitter || '',
      leetcode: t.socialLinks?.leetcode || '',
      other: t.socialLinks?.other || [],
    },
    education: (t.education || []).map((e) => ({
      id: e._id,
      institution: e.institution || '',
      degree: e.degree || '',
      fieldOfStudy: e.fieldOfStudy || '',
      startDate: e.startDate ? formatDate(e.startDate) : '',
      endDate: e.endDate ? formatDate(e.endDate) : 'Present',
      description: e.description || '',
      grade: e.grade || '',
      highlights: e.highlights || [],
    })),
    experience: (t.experience || []).map((e) => ({
      id: e._id,
      company: e.company || '',
      role: e.role || '',
      startDate: formatDate(e.startDate),
      endDate: e.current ? 'Present' : formatDate(e.endDate),
      description: e.description || '',
    })),
    achievements: (t.achievements || []).map((a) => ({
      id: a._id,
      title: a.title || '',
      certificateUrl: a.certificate?.url || a.verifyUrl || '',
      certificateFileId: a.certificate?.fileId || '',
      issuer: a.issuer || '',
      issued: a.issued || '',
      credentialId: a.credentialId || '',
      verifyUrl: a.verifyUrl || a.certificate?.url || '',
    })),
  }
}

// ---- project mapping (mirrors original `yo` / `E2`) ----
export function mapProject(t) {
  if (!t) return null
  return {
    id: t._id || t.id,
    title: t.title || t.name || '',
    shortDescription: t.shortDescription || t.shortBio || t.purpose || '',
    description: t.description || t.purpose || '',
    thumbnail: t.thumbnail?.url || (typeof t.thumbnail === 'string' ? t.thumbnail : '') || '',
    images: (t.images || []).map((n) => ({ id: n._id || n.id || n.fileId, url: n.url || '' })),
    technologies: t.technologies || t.stack || [],
    features: t.features || t.facts || [],
    category: t.category || 'General',
    githubUrl: t.githubUrl || t.github || '',
    liveUrl: t.liveUrl || t.demo || '',
    status: t.status || 'Completed',
    startDate: formatDate(t.startDate),
    completionDate: formatDate(t.completionDate),
    folder: t.folder || '',
  }
}

export function mapProjects(t) {
  if (!t || !Array.isArray(t)) return []
  return t.map(mapProject)
}

// ---- LOCAL data loading (no backend) ----
async function loadJSON(path) {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`Failed to load ${path} (${res.status})`)
  return res.json()
}

// GET /profile -> { success, data }
export async function fetchProfile() {
  return loadJSON('/data/profile.json')
}

// GET /projects -> { success, data }
export async function fetchProjects() {
  return loadJSON('/data/projects.json')
}

// GET /projects/:id -> { success, data }  (resolved locally from projects.json)
export async function fetchProject(id) {
  const res = await loadJSON('/data/projects.json')
  const list = res?.data || []
  const found = list.find((p) => String(p._id || p.id) === String(id))
  return { success: !!found, data: found || null, message: found ? undefined : 'Project not found' }
}

// ---- certificate URL normalization (mirrors original `L`) ----
export function normalizeCertificateUrl(url) {
  if (!url) return ''
  const trimmed = url.trim()
  if (trimmed.includes('drive.google.com')) {
    const m = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/) || trimmed.match(/id=([a-zA-Z0-9_-]+)/)
    if (m && m[1]) return `https://lh3.googleusercontent.com/d/${m[1]}=s1200`
  }
  if (trimmed.includes('dropbox.com')) {
    return trimmed.replace('dl=0', 'raw=1').replace('www.dropbox.com', 'dl.dropboxusercontent.com')
  }
  return trimmed
}
