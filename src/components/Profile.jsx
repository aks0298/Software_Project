import React from 'react'

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}

export default function Profile({ data }) {
  if (!data) return null

  const fullName = `${data.firstName || ''} ${data.secondName || ''}`.trim()
  const username = data.profileName || ''
  const image = data.imageUrl || ''
  const email = data.email || data.userDetails?.email || ''
  const country = data.userDetails?.userPersonalDetails?.country || ''
  const college = data.userDetails?.userPersonalDetails?.collegeDetails?.collegeName || ''
  const degree = data.userDetails?.userPersonalDetails?.degree || ''
  const branch = data.userDetails?.userPersonalDetails?.branch || ''
  const year = data.userDetails?.userPersonalDetails?.yearOfGraduation || ''

  const platforms = data.profileVisibilityConfig?.platformProfileConfigList || []

  // Example stats derived from response or default to 0
  const totalQuestions = 0
  const totalActiveDays = 0
  const awards = 0

  return (
    <div className="profile-root">
      <aside className="left-column">
        <div className="avatar">
          <img src={image} alt={username} />
        </div>
        <h2 className="name">{fullName}</h2>
        <div className="username">@{username}</div>
        <button className="card-btn">Get your Codolio Card</button>

        <div className="meta-list">
          <div className="meta-item">📧 {email}</div>
          <div className="meta-item">📍 {country}</div>
          <div className="meta-item">🎓 {college}</div>
        </div>

        <div className="about">
          <h4>About</h4>
          <p>{data.userDetails?.userPersonalDetails?.bio || 'No bio available'}</p>
        </div>

        <div className="about">
          <h4>Problem Solving Stats</h4>
          <p>View coding platform statistics and achievements</p>
        </div>

        <div className="about">
          <h4>Development Stats</h4>
          <p>Track development progress and contributions</p>
        </div>
      </aside>

      <main className="main-column">
        <header className="top-banner">
          <div className="banner-left">🧩 Showcase Your Problem-Solving Skills</div>
          <div className="banner-right">Connect</div>
        </header>

        <section className="stats-row">
          <StatCard title="Total Questions" value={totalQuestions} />
          <StatCard title="Total Active Days" value={totalActiveDays} />
        </section>

        <section className="stats-row">
          <div className="stat-card">
            <div className="stat-title">0 Submissions in past 6 months</div>
            <div style={{ marginTop: '12px', color: '#666' }}>No activity data</div>
          </div>
        </section>

        <section className="details-grid">
          <div className="card">
            <h3>Awards</h3>
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#666' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏆</div>
              <div>{awards}</div>
              <div style={{ marginTop: '8px' }}>No Badge found</div>
            </div>
          </div>

          <div className="card">
            <h3>Problem Difficulty</h3>
            <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22c55e' }}></div>
                  <span>Easy</span>
                </div>
                <strong>0</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#eab308' }}></div>
                  <span>Medium</span>
                </div>
                <strong>0</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }}></div>
                  <span>Hard</span>
                </div>
                <strong>0</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <h3>Connected Platforms</h3>
          {platforms.length === 0 && <div style={{ color: '#666', marginTop: '12px' }}>No platforms configured</div>}
          {platforms.map((p, idx) => (
            <div key={idx} className="platform-item">
              <span className={`dot ${p.platformEnabled ? 'on' : 'off'}`} />
              <strong>{p.platform}</strong>
              <span className="platform-status">{p.platformEnabled ? '✓ Connected' : '○ Not connected'}</span>
            </div>
          ))}
        </section>

        <section className="card">
          <h3>Education Details</h3>
          <div><strong>Degree:</strong> {degree}</div>
          <div><strong>Branch:</strong> {branch}</div>
          <div><strong>College:</strong> {college}</div>
          <div><strong>Graduation Year:</strong> {year}</div>
        </section>
      </main>
    </div>
  )
}
