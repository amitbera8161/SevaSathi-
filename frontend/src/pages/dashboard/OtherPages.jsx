import React, { useState } from 'react'

// ══════════════ RESOURCES ══════════════
const RESOURCES = [
  { emoji: '📚', cat: 'Books', catColor: '#3B82F6', catBg: 'var(--db-blue-bg)', title: 'NCERT Books Class 9-10 (Set)', by: 'Sunita Dey', loc: 'Behala', avail: true },
  { emoji: '👗', cat: 'Clothes', catColor: '#8B5CF6', catBg: 'var(--db-purple-bg)', title: 'Winter clothes (assorted)', by: 'Rajesh M.', loc: 'Dum Dum', avail: true },
  { emoji: '💊', cat: 'Medicine', catColor: '#DC2626', catBg: 'var(--db-red-light)', title: 'BP medicines (sealed, unexpired)', by: 'Dr. Sharma', loc: 'Garia', avail: true },
  { emoji: '🍱', cat: 'Food', catColor: '#F59E0B', catBg: 'var(--db-amber-bg)', title: 'Daily meal distribution (Mon-Fri)', by: 'Swami Seva', loc: 'Salt Lake', avail: true },
  { emoji: '🎓', cat: 'Tuition', catColor: '#10B981', catBg: 'var(--db-emerald-bg)', title: 'Free Math tutoring Cl. 8-10', by: 'Priya Das', loc: 'Sonarpur', avail: true },
  { emoji: '👔', cat: 'Clothes', catColor: '#8B5CF6', catBg: 'var(--db-purple-bg)', title: 'Professional attire for job seekers', by: 'NGO Uday', loc: 'Howrah', avail: false },
]

const RES_CATS = ['All', 'Food', 'Books', 'Clothes', 'Medicine', 'Tuition']

export function ResourcesPage() {
  const [cat, setCat] = useState('All')
  const [requested, setRequested] = useState([])
  const filtered = RESOURCES.filter(r => cat === 'All' || r.cat === cat)

  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">📦 Resource Exchange</h1>
          <p className="db-page-subtitle">Share and request community resources</p>
        </div>
        <button style={{ background: 'var(--db-green)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '.8rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
          + Share Resource
        </button>
      </div>

      <div className="db-filter-bar db-animate db-animate-1" style={{ padding: '0 0 16px' }}>
        {RES_CATS.map(c => (
          <button key={c} className={`db-filter-btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="db-resource-grid db-animate db-animate-2" style={{ padding: 0 }}>
        {filtered.map((r, i) => (
          <div className="db-resource-card" key={i}>
            <div className="db-resource-img" style={{ background: r.catBg }}>{r.emoji}</div>
            <div className="db-resource-body">
              <div className="db-resource-cat" style={{ color: r.catColor }}>{r.cat}</div>
              <div className="db-resource-title">{r.title}</div>
              <div className="db-resource-loc">👤 {r.by} · 📍 {r.loc}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
                <span style={{ fontSize: '.65rem', fontWeight: '600', color: r.avail ? 'var(--db-emerald)' : 'var(--db-text-4)' }}>
                  {r.avail ? '● Available' : '○ Unavailable'}
                </span>
              </div>
              <button
                className="db-resource-btn"
                onClick={() => r.avail && setRequested(p => [...p, i])}
                style={{
                  background: requested.includes(i) ? 'var(--db-emerald-bg)' : r.avail ? r.catBg : 'var(--db-border)',
                  color: requested.includes(i) ? 'var(--db-emerald)' : r.avail ? r.catColor : 'var(--db-text-4)',
                  cursor: r.avail ? 'pointer' : 'not-allowed',
                }}
              >
                {requested.includes(i) ? '✓ Requested' : r.avail ? 'Request This' : 'Unavailable'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ══════════════ VOLUNTEERS ══════════════
const VOLS = [
  { initials: 'AS', name: 'Ananya Sharma', city: 'Dum Dum', hrs: 84, tasks: 62, color: '#DC2626', badges: ['🩸 Blood Hero', '⭐ Star Volunteer'] },
  { initials: 'RM', name: 'Rajesh Mondal', city: 'Sonarpur', hrs: 71, tasks: 55, color: '#1e88e5', badges: ['🍱 Food Hero', '🤝 Community Leader'] },
  { initials: 'PD', name: 'Priya Das', city: 'Garia', hrs: 63, tasks: 48, color: '#16a974', badges: ['📚 Edu Champion'] },
  { initials: 'SK', name: 'Sourav Khan', city: 'Barasat', hrs: 54, tasks: 41, color: '#7c3aed', badges: ['🚑 Medical Aid'] },
  { initials: 'MR', name: 'Mamata Roy', city: 'Behala', hrs: 47, tasks: 35, color: '#f59e0b', badges: ['💪 Rising Star'] },
]

const OPP = [
  { emoji: '🍱', title: 'Food Distribution Drive', loc: 'Bagbazar Ghat', date: 'Sun, Jan 5', slots: 8 },
  { emoji: '🩸', title: 'Blood Donation Camp', loc: 'Salt Lake Stadium', date: 'Sat, Jan 11', slots: 20 },
  { emoji: '📚', title: 'Free Coaching — Boards', loc: 'Sonarpur School', date: 'Every Saturday', slots: 5 },
]

export function VolunteersPage() {
  const [joined, setJoined] = useState([])

  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">🤝 Volunteers</h1>
          <p className="db-page-subtitle">Our community heroes and upcoming opportunities</p>
        </div>
      </div>

      <div className="db-grid-2 db-animate db-animate-1" style={{ marginBottom: '16px' }}>
        {/* Leaderboard */}
        <div className="db-card">
          <div className="db-card-header">
            <div className="db-card-title">🏆 Leaderboard — This Month</div>
          </div>
          <div className="db-vol-list" style={{ paddingTop: '12px' }}>
            {VOLS.map((v, i) => (
              <div className="db-vol-item" key={i}>
                <div className={`db-vol-rank ${i===0?'gold':i===1?'silver':i===2?'bronze':''}`}>
                  {i===0?'🥇':i===1?'🥈':i===2?'🥉':`#${i+1}`}
                </div>
                <div className="db-vol-avatar" style={{ background: v.color }}>{v.initials}</div>
                <div style={{ flex: 1 }}>
                  <div className="db-vol-name">{v.name}</div>
                  <div className="db-vol-stat">{v.city}</div>
                  <div style={{ display: 'flex', gap: '4px', marginTop: '4px', flexWrap: 'wrap' }}>
                    {v.badges.map(b => (
                      <span key={b} style={{ fontSize: '.6rem', background: 'var(--db-bg)', border: '1px solid var(--db-border)', padding: '2px 6px', borderRadius: '10px', color: 'var(--db-text-3)', fontWeight: '500' }}>{b}</span>
                    ))}
                  </div>
                </div>
                <div className="db-vol-hrs">
                  <div className="h">{v.hrs}h</div>
                  <div className="l">{v.tasks} tasks</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Opportunities */}
        <div className="db-card">
          <div className="db-card-header">
            <div className="db-card-title">📅 Upcoming Opportunities</div>
          </div>
          <div style={{ padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {OPP.map((o, i) => (
              <div key={i} style={{ background: 'var(--db-bg)', border: '1px solid var(--db-border)', borderRadius: '12px', padding: '14px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ fontSize: '1.8rem', width: '44px', height: '44px', background: 'var(--db-surface)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{o.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', fontSize: '.85rem', color: 'var(--db-text)' }}>{o.title}</div>
                  <div style={{ fontSize: '.72rem', color: 'var(--db-text-3)', marginTop: '3px' }}>📍 {o.loc} · 📅 {o.date}</div>
                  <div style={{ fontSize: '.68rem', color: 'var(--db-blue)', marginTop: '3px' }}>{o.slots} slots open</div>
                </div>
                <button
                  onClick={() => setJoined(p => [...p, i])}
                  style={{ background: joined.includes(i) ? 'var(--db-green-bg)' : 'var(--db-mist)', color: joined.includes(i) ? 'var(--db-green)' : 'var(--db-blue-2)', border: 'none', borderRadius: '8px', padding: '7px 14px', fontSize: '.75rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .2s', flexShrink: 0 }}
                >
                  {joined.includes(i) ? '✓ Joined' : 'Join'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ══════════════ COMMUNITY FEED ══════════════
const POSTS = [
  { initials: 'AS', name: 'Ananya Sharma', color: '#DC2626', time: '5 min ago', type: 'Story', typeColor: '#10B981', typeBg: 'var(--db-emerald-bg)', text: 'Just donated blood at SSKM Hospital! If you\'re in the O- group and can help, please register. It saved a life today. 🙏', likes: 48, comments: 12 },
  { initials: 'SS', name: 'Seva Sangha', color: '#1e88e5', time: '20 min ago', type: 'Update', typeColor: '#F59E0B', typeBg: 'var(--db-amber-bg)', text: 'FLOOD RELIEF UPDATE: Our team has reached Barasat with 200 food packets and blankets. Thank you to all 34 volunteers who came forward!', likes: 127, comments: 34 },
  { initials: 'PD', name: 'Priya Das', color: '#16a974', time: '1 hr ago', type: 'Highlight', typeColor: '#8B5CF6', typeBg: 'var(--db-purple-bg)', text: 'Completed my 50th tutoring session! The Class 10 student got 92% in their math test. This is why we do this ❤️ #SevaSathi #Education', likes: 89, comments: 21 },
  { initials: 'RM', name: 'Rajesh Mondal', color: '#7c3aed', time: '2 hrs ago', type: 'Story', typeColor: '#10B981', typeBg: 'var(--db-emerald-bg)', text: 'Community kitchen at Bagbazar served 650 meals today! Record for this month. Huge thanks to the team. Need more volunteers for next Saturday.', likes: 203, comments: 67 },
]

export function CommunityFeedPage() {
  const [liked, setLiked] = useState([])

  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">💬 Community Feed</h1>
          <p className="db-page-subtitle">Stories, updates, and highlights from your community</p>
        </div>
      </div>

      <div className="db-feed-list db-animate db-animate-1" style={{ padding: 0 }}>
        {POSTS.map((p, i) => (
          <div className="db-feed-item" key={i}>
            <div className="db-feed-header">
              <div className="db-feed-avatar" style={{ background: p.color }}>{p.initials}</div>
              <div>
                <div className="db-feed-name">{p.name}</div>
                <div className="db-feed-time">{p.time}</div>
              </div>
              <span className="db-feed-type-badge" style={{ background: p.typeBg, color: p.typeColor }}>{p.type}</span>
            </div>
            <p className="db-feed-text">{p.text}</p>
            <div className="db-feed-actions">
              <button className="db-feed-action-btn" onClick={() => setLiked(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])} style={{ color: liked.includes(i) ? 'var(--db-red)' : undefined }}>
                <svg viewBox="0 0 24 24" fill={liked.includes(i) ? 'var(--db-red)' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {p.likes + (liked.includes(i) ? 1 : 0)}
              </button>
              <button className="db-feed-action-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {p.comments}
              </button>
              <button className="db-feed-action-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
                Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ══════════════ ANALYTICS ══════════════
function SimpleBarH({ label, val, max, color }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '.78rem', color: 'var(--db-text-2)' }}>{label}</span>
        <span style={{ fontSize: '.78rem', fontWeight: '700', color: 'var(--db-text)', fontFamily: 'Outfit' }}>{val}</span>
      </div>
      <div className="db-progress-bar">
        <div className="db-progress-fill" style={{ width: `${(val/max)*100}%`, '--bar-color': color }} />
      </div>
    </div>
  )
}

export function AnalyticsPage() {
  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">📊 Analytics</h1>
          <p className="db-page-subtitle">Community impact and growth metrics</p>
        </div>
      </div>

      <div className="db-stats-grid db-animate db-animate-1">
        {[
          { val: '1,247', label: 'Total Donors', color: '#c0392b', icon: '🩸' },
          { val: '4,892', label: 'Help Requests Fulfilled', color: '#16a974', icon: '✅' },
          { val: '38,420', label: 'Volunteer Hours', color: '#1565c0', icon: '⏱' },
          { val: '92%', label: 'Resolution Rate', color: '#7c3aed', icon: '📈' },
        ].map(s => (
          <div className="db-stat-card" key={s.label} style={{ '--card-accent': s.color }}>
            <div style={{ fontSize: '1.6rem', marginBottom: '8px' }}>{s.icon}</div>
            <div className="db-stat-value" style={{ color: s.color }}>{s.val}</div>
            <div className="db-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="db-grid-2 db-animate db-animate-2" style={{ marginTop: '16px' }}>
        <div className="db-card">
          <div className="db-card-header"><div className="db-card-title">Blood Demand by Group</div></div>
          <div className="db-card-body" style={{ paddingTop: '16px' }}>
            {[['O+', 312, '#c0392b'], ['B+', 248, '#1e88e5'], ['A+', 195, '#16a974'], ['AB+', 121, '#7c3aed'], ['O-', 98, '#f59e0b']].map(([l,v,c]) => (
              <SimpleBarH key={l} label={l} val={v} max={312} color={c} />
            ))}
          </div>
        </div>

        <div className="db-card">
          <div className="db-card-header"><div className="db-card-title">City-wise Activity</div></div>
          <div className="db-card-body" style={{ paddingTop: '16px' }}>
            {[['Kolkata South', 423, '#1565c0'], ['North 24 PGS', 287, '#16a974'], ['Howrah', 198, '#7c3aed'], ['Kolkata Central', 341, '#c0392b'], ['Barasat', 156, '#f59e0b']].map(([l,v,c]) => (
              <SimpleBarH key={l} label={l} val={v} max={423} color={c} />
            ))}
          </div>
        </div>

        <div className="db-card db-col-span-2">
          <div className="db-card-header"><div className="db-card-title">Help Request Categories</div></div>
          <div className="db-card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '12px', paddingTop: '16px', textAlign: 'center' }}>
            {[['🩸','Blood','38%','#c0392b'], ['🍱','Food','27%','#f59e0b'], ['💊','Medicine','15%','#1e88e5'], ['🏠','Shelter','12%','#7c3aed'], ['📚','Education','8%','#16a974']].map(([e,l,p,c]) => (
              <div key={l} style={{ background: 'var(--db-bg)', borderRadius: '12px', padding: '16px 8px', border: '1px solid var(--db-border)' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '6px' }}>{e}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: '800', fontFamily: 'Outfit', color: c }}>{p}</div>
                <div style={{ fontSize: '.7rem', color: 'var(--db-text-3)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
