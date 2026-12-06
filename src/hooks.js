import { useEffect, useState } from 'react'
import { fetchProfile, fetchProjects, fetchProject, mapProfile, mapProjects, mapProject } from './api'

// mirrors original `W5`
export function useProfile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        setLoading(true)
        const res = await fetchProfile()
        if (active) {
          if (res && res.success) setProfile(mapProfile(res.data))
          else setError(res?.message || 'Failed to load profile data')
        }
      } catch (e) {
        if (active) setError(e.message || 'An unexpected error occurred')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => { active = false }
  }, [])

  return { profile, loading, error }
}

// mirrors original `q5`
export function useProjects(params = {}) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const key = JSON.stringify(params)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        setLoading(true)
        const res = await fetchProjects(params)
        if (active) {
          if (res && res.success) setProjects(mapProjects(res.data))
          else setError(res?.message || 'Failed to load projects')
        }
      } catch (e) {
        if (active) setError(e.message || 'An unexpected error occurred')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return { projects, loading, error }
}

// mirrors original `K5`
export function useProject(id) {
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    let active = true
    ;(async () => {
      try {
        setLoading(true)
        const res = await fetchProject(id)
        if (active) {
          if (res && res.success) setProject(mapProject(res.data))
          else setError(res?.message || 'Failed to load project details')
        }
      } catch (e) {
        if (active) setError(e.message || 'An unexpected error occurred')
      } finally {
        if (active) setLoading(false)
      }
    })()
    return () => { active = false }
  }, [id])

  return { project, loading, error }
}
