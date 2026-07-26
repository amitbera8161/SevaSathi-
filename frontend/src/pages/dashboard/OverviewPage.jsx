import React, { useState } from 'react'

const STATS = [
  {
    value: '1,247', label: 'Active Donors', trend: '+12%', trendDir: 'up',
    trendLabel: 'vs last week',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    accent: '#c0392b', iconBg: 'var(--db-red-light)', iconColor: 'var(--db-ember)',
  },
  {
    value: '38', label: 'Emergencies Today', trend: '-5', trendDir: 'up',
    trendLabel: 'vs yesterday',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    accent: '#f59e0b', iconBg: 'var(--db-yellow-bg)', iconColor: 'var(--db-yellow)',
  },
  {
    value: '94', label: 'Volunteers Online', trend: '+18', trendDir: 'up',
    trendLabel: 'active now',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    accent: '#16a974', iconBg: 'var(--db-green-bg)', iconColor: 'var(--db-green)',
  },
  {
    value: '562', label: 'Resources Shared', trend: '+34', trendDir: 'up',
    trendLabel: 'this month',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="21 8 21 21 3 21 3 8" /><rect x="1" y="3" width="22" height="5" />
        <line x1="10" y1="12" x2="14" y2="12" />
      </svg>
    ),
    accent: '#1565c0', iconBg: 'var(--db-mist)', iconColor: 'var(--db-blue-2)',
  },
]

const EMERGENCIES = [
  { type: 'blood', emoji: '🩸', title: 'O- Blood Urgently Needed', loc: 'SSKM Hospital, Kolkata', time: '8 min ago', level: 'critical', id: 1 },
  { type: 'food', emoji: '🍱', title: 'Family of 5 Needs Food Support', loc: 'Sonarpur, South 24 PGS', time: '22 min ago', level: 'moderate', id: 2 },
  { type: 'med', emoji: '💊', title: 'Insulin Required — Elderly Patient', loc: 'Garia, Kolkata', time: '45 min ago', level: 'critical', id: 3 },
  { type: 'shelter', emoji: '🏠', title: 'Flood-affected family needs shelter', loc: 'Barasat, North 24 PGS', time: '1.5 hrs ago', level: 'moderate', id: 4 },
]

const BLOOD = [
  { type: 'A+', count: 24, status: 'high' },
  { type: 'A-', count: 6, status: 'low' },
  { type: 'B+', count: 18, status: 'high' },
  { type: 'B-', count: 3, status: 'low' },
  { type: 'O+', count: 31, status: 'high' },
  { type: 'O-', count: 2, status: 'low' },
  { type: 'AB+', count: 11, status: 'med' },
  { type: 'AB-', count: 5, status: 'med' },
]

const TIMELINE = [
  { dot: '🩸', bg: '#FEE2E2', title: 'Blood donation completed', desc: 'Ananya Sharma donated B+ in Dum Dum', time: '2 min ago' },
  { dot: '✅', bg: '#D1FAE5', title: 'Emergency resolved', desc: 'Food request fulfilled in Behala', time: '15 min ago' },
  { dot: '🤝', bg: '#DBEAFE', title: 'New volunteer joined', desc: 'Rajesh Mondal joined as medical volunteer', time: '28 min ago' },
  { dot: '📦', bg: '#EDE9FE', title: 'Resources exchanged', desc: 'Books shared: 12 items via Barasat hub', time: '1 hr ago' },
  { dot: '🚨', bg: '#FEF3C7', title: 'Emergency reported', desc: 'Oxygen cylinder needed at IPGMER', time: '1.5 hrs ago' },
]

const VOL = [
  { initials: 'AS', name: 'Ananya Sharma', city: 'Dum Dum', hrs: 84, tasks: 62, color: '#1565c0' },
  { initials: 'RM', name: 'Rajesh Mondal', city: 'Sonarpur', hrs: 71, tasks: 55, color: '#1e88e5' },
  { initials: 'PD', name: 'Priya Das', city: 'Garia', hrs: 63, tasks: 48, color: '#16a974' },
  { initials: 'SK', name: 'Sourav Khan', city: 'Barasat', hrs: 54, tasks: 41, color: '#7c3aed' },
]

// Simple SVG bar chart
function MiniBarChart() {
  const data = [28, 42, 35, 58, 47, 63, 72, 55, 68, 82, 76, 91]
  const months = ['J','F','M','A','M','J','J','A','S','O','N','D']
  const max = Math.max(...data)
  const W = 100, H = 60
  const barW = 6, gap = (W - barW * 12) / 13

  return (
    <svg viewBox={`0 0 ${W} ${H + 14}`} width="100%" style={{ overflow: 'visible' }}>
      {data.map((v, i) => {
        const bh = (v / max) * H
        const x = gap + i * (barW + gap)
        const isLast = i === data.length - 1
        return (
          <g key={i}>
            <rect
              x={x} y={H - bh} width={barW} height={bh}
              rx="2"
              fill={isLast ? '#1565c0' : '#dbeafe'}
            />
            <text x={x + barW / 2} y={H + 10} textAnchor="middle" fontSize="4" fill="#94A3B8">{months[i]}</text>
          </g>
        )
      })}
    </svg>
  )
}

// Simple SVG line chart
function MiniLineChart() {
  const points = [30, 45, 38, 60, 52, 70, 65, 80, 74, 90, 85, 95]
  const W = 100, H = 50
  const max = Math.max(...points)
  const coords = points.map((v, i) => [i * (W / (points.length - 1)), H - (v / max) * H])
  const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0]},${c[1]}`).join(' ')
  const areaD = `${pathD} L${W},${H} L0,${H} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" preserveAspectRatio="none" style={{ height: '80px' }}>
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e88e5" stopOpacity=".22" />
          <stop offset="100%" stopColor="#1e88e5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill="url(#areaGrad)" />
      <path d={pathD} fill="none" stroke="#1e88e5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {coords.map((c, i) => i === coords.length - 1 && (
        <circle key={i} cx={c[0]} cy={c[1]} r="2.5" fill="#DC2626" />
      ))}
    </svg>
  )
}

export default function OverviewPage() {
  const [helpedIds, setHelpedIds] = useState([])

  return (
    <div>
      {/* Header */}
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">Good morning, Rahul 👋</h1>
          <p className="db-page-subtitle">Here's what's happening in your community today</p>
        </div>
        <div className="db-live-badge">
          <span className="dot" />
          Live Updates
        </div>
      </div>

      {/* Alert Strip */}
      <div className="db-alert-strip db-animate db-animate-1">
        <svg className="db-alert-strip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="db-alert-strip-text">
          <strong>3 Critical Alerts:</strong> O- blood shortage at 2 hospitals · Flood relief ongoing in North 24 PGS · 14 families need food support today
        </p>
      </div>

      {/* Stats */}
      <div className="db-stats-grid db-animate db-animate-2">
        {STATS.map((s, i) => (
          <div className="db-stat-card" key={i} style={{ '--card-accent': s.accent, '--card-icon-bg': s.iconBg, '--card-icon-color': s.iconColor }}>
            <div className="db-stat-icon-wrap">{s.icon}</div>
            <div className="db-stat-value">{s.value}</div>
            <div className="db-stat-label">{s.label}</div>
            <div className={`db-stat-trend ${s.trendDir}`}>
              {s.trendDir === 'up' ? '↑' : '↓'} {s.trend}
              <span>{s.trendLabel}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Row 1: Chart + Blood */}
      <div className="db-grid-2 db-animate db-animate-3" style={{ marginBottom: '16px' }}>
        {/* Activity Chart */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">Community Activity</div>
              <div className="db-card-subtitle">Help requests this year</div>
            </div>
            <button className="db-card-action">View All</button>
          </div>
          <div className="db-card-body">
            <MiniLineChart />
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '.72rem', color: 'var(--db-text-3)' }}>
                <div style={{ width: '10px', height: '3px', background: '#1e88e5', borderRadius: '2px' }} />
                Help Requests
              </div>
              <div style={{ fontSize: '.82rem', fontWeight: '700', color: 'var(--db-text)' }}>
                +26% vs last year
              </div>
            </div>
          </div>
        </div>

        {/* Blood Availability */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">🩸 Blood Availability</div>
              <div className="db-card-subtitle">Live stock — Kolkata region</div>
            </div>
            <div className="db-live-badge" style={{ fontSize: '.65rem' }}>
              <span className="dot" />Live
            </div>
          </div>
          <div className="db-blood-grid">
            {BLOOD.map(b => (
              <div className={`db-blood-item ${b.status === 'low' ? 'critical' : ''}`} key={b.type}>
                <div className="db-blood-type">{b.type}</div>
                <div className="db-blood-count">{b.count} donors</div>
                <div className={`db-blood-dot ${b.status}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Emergencies + Timeline */}
      <div className="db-grid-2 db-animate db-animate-4" style={{ marginBottom: '16px' }}>
        {/* Recent Emergencies */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">🚨 Active Emergencies</div>
              <div className="db-card-subtitle">Near you · Kolkata</div>
            </div>
            <button className="db-card-action">See All 38</button>
          </div>
          <div style={{ height: '12px' }} />
          <div className="db-emergency-list">
            {EMERGENCIES.map(e => (
              <div className={`db-emergency-item ${e.level}`} key={e.id}>
                <div className={`db-em-icon ${e.type}`}>{e.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="db-em-title">{e.title}</div>
                  <div className="db-em-meta">
                    <span>📍 {e.loc}</span>
                    <span>⏱ {e.time}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', flexShrink: 0 }}>
                  <span className={`db-priority-badge ${e.level}`}>{e.level}</span>
                  {!helpedIds.includes(e.id) ? (
                    <button className="db-help-btn" onClick={() => setHelpedIds(p => [...p, e.id])}>Help</button>
                  ) : (
                    <span style={{ fontSize: '.7rem', color: 'var(--db-green)', fontWeight: '600' }}>✓ Accepted</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">Activity Timeline</div>
              <div className="db-card-subtitle">Latest community actions</div>
            </div>
          </div>
          <div className="db-timeline" style={{ paddingTop: '16px' }}>
            {TIMELINE.map((t, i) => (
              <div className="db-timeline-item" key={i}>
                <div className="db-timeline-dot" style={{ background: t.bg, fontSize: '1.1rem' }}>{t.dot}</div>
                <div>
                  <div className="db-tl-title">{t.title}</div>
                  <div className="db-tl-desc">{t.desc}</div>
                  <div className="db-tl-time">{t.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Monthly donations + Volunteers */}
      <div className="db-grid-2 db-animate db-animate-5">
        {/* Donation Trends */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">Monthly Donations</div>
              <div className="db-card-subtitle">Blood donations per month</div>
            </div>
          </div>
          <div className="db-card-body">
            <MiniBarChart />
            <div style={{ marginTop: '8px', padding: '10px', background: 'var(--db-bg)', borderRadius: '8px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
              {[['Total', '847'], ['Avg/Month', '71'], ['Peak', 'Dec']].map(([l, v]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: '800', fontFamily: 'Outfit', color: 'var(--db-text)' }}>{v}</div>
                  <div style={{ fontSize: '.65rem', color: 'var(--db-text-4)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Volunteers */}
        <div className="db-card">
          <div className="db-card-header">
            <div>
              <div className="db-card-title">🏆 Top Volunteers</div>
              <div className="db-card-subtitle">This month's leaders</div>
            </div>
            <button className="db-card-action">Leaderboard</button>
          </div>
          <div style={{ height: '12px' }} />
          <div className="db-vol-list">
            {VOL.map((v, i) => (
              <div className="db-vol-item" key={i}>
                <div className={`db-vol-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                </div>
                <div className="db-vol-avatar" style={{ background: v.color }}>{v.initials}</div>
                <div>
                  <div className="db-vol-name">{v.name}</div>
                  <div className="db-vol-stat">{v.city} · {v.tasks} tasks</div>
                </div>
                <div className="db-vol-hrs">
                  <div className="h">{v.hrs}h</div>
                  <div className="l">contributed</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
