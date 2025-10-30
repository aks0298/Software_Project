import React, { useEffect, useState } from 'react'
import Profile from './components/Profile'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch the local profile JSON placed in public/profile.json
    fetch('/profile.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load profile.json')
        return res.json()
      })
      .then(json => {
        setProfile(json.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="app-center">Loading profile...</div>
  if (error) return <div className="app-center">Error: {error}</div>

  return (
    <div className="app-root">
      <div className="container">
        <Profile data={profile} />
      </div>
    </div>
  )
}
