import React, { useState } from 'react'

const ITEMS = [
  { id:1, emoji:'🩸', type:'blood', cat:'Blood', title:'A+ Blood Urgently Required', desc:'Patient post-surgery needs 2 units A+ blood at SSKM Hospital', loc:'SSKM Hospital, Park Circus', time:'6 min ago', level:'critical', helpers:3 },
  { id:2, emoji:'🍱', type:'food', cat:'Food', title:'Single mother needs grocery help', desc:'Family of 3 — 5-year-old child. No food since morning.', loc:'Sonarpur, South 24 PGS', time:'18 min ago', level:'critical', helpers:1 },
  { id:3, emoji:'💊', type:'med', cat:'Medicine', title:'Insulin & BP medicine required', desc:'Elderly patient (82F) ran out of critical medicines', loc:'Garia, Kolkata South', time:'34 min ago', level:'moderate', helpers:0 },
  { id:4, emoji:'🏠', type:'shelter', cat:'Shelter', title:'Flood-displaced family needs shelter', desc:'Family of 6 affected by Ichamati flooding. Need temporary accommodation.', loc:'Barasat, North 24 PGS', time:'1 hr ago', level:'moderate', helpers:7 },
  { id:5, emoji:'🚑', type:'transport', cat:'Transport', title:'Emergency vehicle needed', desc:'Patient in critical condition — need transport to SSKM from Jadavpur', loc:'Jadavpur, Kolkata', time:'2 hrs ago', level:'critical', helpers:2 },
  { id:6, emoji:'📚', type:'edu', cat:'Education', title:'Tuition help for Class 10 student', desc:'Meritorious student needs study support before board exams', loc:'Behala, Kolkata', time:'3 hrs ago', level:'moderate', helpers:4 },
  { id:7, emoji:'✅', type:'food', cat:'Food', title:'Weekend community meal distributed', desc:'500+ meals served at Bagbazar Ghat — volunteers needed for next weekend', loc:'Bagbazar, Kolkata', time:'5 hrs ago', level:'resolved', helpers:22 },
]

const CATS = ['All', 'Critical', 'Moderate', 'Resolved', 'Blood', 'Food', 'Medicine', 'Shelter']

export default function EmergencyPage() {
  const [filter, setFilter] = useState('All')
  const [accepted, setAccepted] = useState([])

  const filtered = ITEMS.filter(item => {
    if (filter === 'All') return true
    if (filter === 'Critical') return item.level === 'critical'
    if (filter === 'Moderate') return item.level === 'moderate'
    if (filter === 'Resolved') return item.level === 'resolved'
    return item.cat === filter
  })

  return (
    <div>
      <div className="db-page-header db-animate">
        <div>
          <h1 className="db-page-title">🚨 Emergency Requests</h1>
          <p className="db-page-subtitle">Real-time help requests in your area</p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="db-live-badge" style={{ background: 'var(--db-red-light)', color: 'var(--db-red)' }}>
            <span className="dot" style={{ background: 'var(--db-red)' }} />
            {ITEMS.filter(i => i.level === 'critical').length} Critical
          </div>
          <button style={{ background: 'var(--db-red)', color: 'white', border: 'none', borderRadius: '8px', padding: '7px 14px', fontSize: '.78rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
            + Post Request
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '20px' }} className="db-animate db-animate-1">
        {[
          { label: 'Active', val: ITEMS.filter(i=>i.level!=='resolved').length, color: '#DC2626', bg: 'var(--db-red-light)' },
          { label: 'Resolved Today', val: ITEMS.filter(i=>i.level==='resolved').length, color: '#10B981', bg: 'var(--db-green-bg)' },
          { label: 'Volunteers Helping', val: ITEMS.reduce((a,b)=>a+b.helpers,0), color: '#3B82F6', bg: 'var(--db-mist)' },
        ].map(s => (
          <div className="db-card" key={s.label} style={{ padding: '16px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', fontFamily: 'Outfit', color: s.color }}>{s.val}</div>
            <div style={{ fontSize: '.75rem', color: 'var(--db-text-3)', marginTop: '3px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="db-filter-bar db-animate db-animate-2" style={{ padding: '0 0 16px', flexWrap: 'wrap' }}>
        {CATS.map(c => (
          <button key={c} className={`db-filter-btn ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      {/* Emergency Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} className="db-animate db-animate-3">
        {filtered.map(item => (
          <div key={item.id} className={`db-card db-emergency-item`} style={{ padding: 0 }}>
            <div style={{ display: 'flex', gap: '14px', padding: '16px', borderLeft: `4px solid ${item.level === 'critical' ? 'var(--db-red)' : item.level === 'resolved' ? 'var(--db-green)' : 'var(--db-amber)'}` }}>
              <div className={`db-em-icon ${item.type}`} style={{ width: '46px', height: '46px', fontSize: '1.3rem' }}>{item.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="db-em-title" style={{ fontSize: '.9rem' }}>{item.title}</span>
                  <span className={`db-priority-badge ${item.level}`}>{item.level}</span>
                  <span style={{ background: 'var(--db-bg)', border: '1px solid var(--db-border)', padding: '2px 8px', borderRadius: '10px', fontSize: '.62rem', color: 'var(--db-text-3)', fontWeight: '600' }}>{item.cat}</span>
                </div>
                <p style={{ fontSize: '.8rem', color: 'var(--db-text-2)', marginTop: '5px', lineHeight: '1.5' }}>{item.desc}</p>
                <div className="db-em-meta" style={{ marginTop: '7px' }}>
                  <span>📍 {item.loc}</span>
                  <span>⏱ {item.time}</span>
                  <span style={{ color: 'var(--db-blue-2)' }}>🤝 {item.helpers} helping</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0, alignItems: 'flex-end' }}>
                {item.level !== 'resolved' && !accepted.includes(item.id) && (
                  <button
                    onClick={() => setAccepted(p => [...p, item.id])}
                    style={{ background: item.level === 'critical' ? 'var(--db-red)' : 'var(--db-blue-2)', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '.78rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', transition: 'all .2s' }}
                  >
                    ✋ Help Now
                  </button>
                )}
                {accepted.includes(item.id) && (
                  <span style={{ background: 'var(--db-green-bg)', color: 'var(--db-green)', padding: '6px 12px', borderRadius: '8px', fontSize: '.78rem', fontWeight: '600' }}>✓ Accepted</span>
                )}
                {item.level === 'resolved' && (
                  <span style={{ background: 'var(--db-green-bg)', color: 'var(--db-green)', padding: '6px 12px', borderRadius: '8px', fontSize: '.78rem', fontWeight: '600' }}>✅ Resolved</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
