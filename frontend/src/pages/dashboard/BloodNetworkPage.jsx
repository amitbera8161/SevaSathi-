import React, { useState } from 'react'

const DONORS = [
  { initials: 'AS', name: 'Ananya Sharma', type: 'O-', city: 'Dum Dum', dist: '1.2 km', avail: true, verified: true, color: '#DC2626' },
  { initials: 'RM', name: 'Rajesh Mondal', type: 'B+', city: 'Sonarpur', dist: '3.4 km', avail: true, verified: true, color: '#3B82F6' },
  { initials: 'PD', name: 'Priya Das', type: 'A+', city: 'Garia', dist: '4.1 km', avail: false, verified: true, color: '#10B981' },
  { initials: 'SK', name: 'Sourav Khan', type: 'AB+', city: 'Barasat', dist: '8.2 km', avail: true, verified: false, color: '#8B5CF6' },
  { initials: 'MR', name: 'Mamata Roy', type: 'O+', city: 'Behala', dist: '5.6 km', avail: true, verified: true, color: '#F59E0B' },
  { initials: 'TG', name: 'Tanmoy Ghosh', type: 'B-', city: 'Dum Dum', dist: '2.1 km', avail: false, verified: true, color: '#EC4899' },
  { initials: 'SB', name: 'Sujata Banerjee', type: 'A-', city: 'Howrah', dist: '6.3 km', avail: true, verified: true, color: '#14B8A6' },
  { initials: 'AB', name: 'Arjun Bose', type: 'AB-', city: 'Salt Lake', dist: '4.8 km', avail: true, verified: false, color: '#F97316' },
]

const GROUPS = ['All', 'A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

export default function BloodNetworkPage() {
  const [activeGroup, setActiveGroup] = useState('All')
  const [contacted, setContacted] = useState([])

  const filtered = DONORS.filter(d => activeGroup === 'All' || d.type === activeGroup)

  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">🩸 Blood Network</h1>
          <p className="db-page-subtitle">Find nearby verified blood donors instantly</p>
        </div>
        <div className="db-live-badge">
          <span className="dot" />
          {DONORS.filter(d => d.avail).length} Available Now
        </div>
      </div>

      <div className="db-alert-strip db-animate db-animate-1" style={{ background: 'linear-gradient(90deg, rgba(220,38,38,.08), rgba(220,38,38,.04))', borderColor: 'rgba(220,38,38,.2)' }}>
        <svg style={{ color: 'var(--db-red)', width: '18px', height: '18px', flexShrink: 0 }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        <p className="db-alert-strip-text">
          <strong>Critical shortage:</strong> O- and B- blood groups urgently needed at SSKM Hospital and NRS Medical College.
        </p>
      </div>

      {/* Filters */}
      <div className="db-card db-animate db-animate-2" style={{ marginBottom: '16px' }}>
        <div className="db-card-header">
          <div className="db-card-title">Filter by Blood Group</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div className="db-search-bar" style={{ maxWidth: '220px', height: '34px' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input type="text" placeholder="Search by name, city…" />
            </div>
          </div>
        </div>
        <div className="db-filter-bar" style={{ paddingTop: '12px' }}>
          {GROUPS.map(g => (
            <button key={g} className={`db-filter-btn ${activeGroup === g ? 'active' : ''}`} onClick={() => setActiveGroup(g)}>
              {g === 'All' ? '🩸 ' : ''}{g}
            </button>
          ))}
        </div>
      </div>

      {/* Map preview */}
      <div className="db-card db-animate db-animate-3" style={{ marginBottom: '16px' }}>
        <div className="db-card-header">
          <div className="db-card-title">📍 Nearby Donors Map</div>
          <div style={{ fontSize: '.75rem', color: 'var(--db-text-3)' }}>Kolkata region · ~15 km radius</div>
        </div>
        <div className="db-map-preview">
          <div className="db-map-overlay" />
          {/* Simulated map dots */}
          <div className="db-map-dot" style={{ top: '30%', left: '45%' }} />
          <div className="db-map-dot" style={{ top: '55%', left: '60%', animationDelay: '.4s' }} />
          <div className="db-map-dot" style={{ top: '40%', left: '30%', animationDelay: '.8s' }} />
          <div className="db-map-dot" style={{ top: '65%', left: '50%', animationDelay: '1.2s' }} />
          <div className="db-map-label" style={{ top: '25%', left: '50%' }}>Dum Dum · 3 donors</div>
          <div className="db-map-label" style={{ top: '58%', left: '62%' }}>Sonarpur · 2 donors</div>
          <div className="db-map-label" style={{ top: '40%', left: '15%' }}>Behala · 4 donors</div>
          <div style={{ position: 'absolute', bottom: '10px', right: '12px', background: 'var(--db-surface)', padding: '4px 10px', borderRadius: '6px', fontSize: '.7rem', color: 'var(--db-text-3)', boxShadow: 'var(--db-shadow-sm)' }}>
            Simulated preview
          </div>
        </div>
      </div>

      {/* Donors Grid */}
      <div className="db-card db-animate db-animate-4">
        <div className="db-card-header">
          <div>
            <div className="db-card-title">Verified Donors</div>
            <div className="db-card-subtitle">{filtered.length} donors found · Sorted by distance</div>
          </div>
        </div>
        <div className="db-donor-grid" style={{ paddingTop: '16px' }}>
          {filtered.map((d, i) => (
            <div className="db-donor-card" key={i}>
              <div className="db-donor-bg" style={{ background: d.avail ? '#DC2626' : '#94A3B8' }}>{d.type}</div>
              <div style={{ flex: 1 }}>
                <div className="db-donor-name">{d.name}</div>
                <div className="db-donor-meta">📍 {d.city} · {d.dist}</div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '5px', flexWrap: 'wrap' }}>
                  {d.verified && <span className="db-donor-badge">✓ Verified</span>}
                  <span style={{ fontSize: '.62rem', padding: '2px 6px', borderRadius: '10px', display: 'inline-block', background: d.avail ? 'var(--db-green-bg)' : 'var(--db-border)', color: d.avail ? 'var(--db-green)' : 'var(--db-text-3)', fontWeight: '600' }}>
                    {d.avail ? '● Available' : '○ Unavailable'}
                  </span>
                </div>
              </div>
              {d.avail && (
                <button className="db-donor-contact" onClick={() => setContacted(p => [...p, i])} title="Contact donor"
                  style={contacted.includes(i) ? { background: 'var(--db-green)', color: 'white' } : {}}>
                  {contacted.includes(i) ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
