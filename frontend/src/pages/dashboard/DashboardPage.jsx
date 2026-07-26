import React, { useState } from 'react'
import DashSidebar from '../../components/layout/DashSidebar.jsx'
import DashTopbar from '../../components/layout/DashTopbar.jsx'
import OverviewPage from './OverviewPage.jsx'
import BloodNetworkPage from './BloodNetworkPage.jsx'
import EmergencyPage from './EmergencyPage.jsx'
import { ResourcesPage, VolunteersPage, CommunityFeedPage, AnalyticsPage } from './OtherPages.jsx'
import '../../css/dashboard.css'

const PAGE_TITLES = {
  overview: 'Dashboard Overview',
  blood: 'Blood Network',
  emergency: 'Emergency Requests',
  resources: 'Resource Exchange',
  volunteers: 'Volunteers',
  feed: 'Community Feed',
  analytics: 'Analytics',
  settings: 'Settings',
}

function SettingsPage() {
  return (
    <div>
      <div className="db-page-header">
        <h1 className="db-page-title">⚙️ Settings</h1>
      </div>
      <div className="db-card" style={{ padding: '24px', maxWidth: '500px' }}>
        <div style={{ fontSize: '.9rem', fontWeight: '600', color: 'var(--db-text)', marginBottom: '16px' }}>Profile Settings</div>
        {['Full Name', 'Email', 'Phone', 'City'].map(f => (
          <div key={f} style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '.75rem', fontWeight: '500', color: 'var(--db-text-3)', display: 'block', marginBottom: '5px' }}>{f}</label>
            <input style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--db-border)', borderRadius: '8px', background: 'var(--db-bg)', color: 'var(--db-text)', fontSize: '.83rem', fontFamily: 'inherit', outline: 'none' }} placeholder={`Enter ${f.toLowerCase()}`} />
          </div>
        ))}
        <button style={{ background: 'var(--db-blue)', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 20px', fontSize: '.82rem', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>
          Save Changes
        </button>
      </div>
    </div>
  )
}

const PAGES = {
  overview: OverviewPage,
  blood: BloodNetworkPage,
  emergency: EmergencyPage,
  resources: ResourcesPage,
  volunteers: VolunteersPage,
  feed: CommunityFeedPage,
  analytics: AnalyticsPage,
  settings: SettingsPage,
}

export default function DashboardPage() {
  const [activePage, setActivePage] = useState('overview')
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const ActiveComponent = PAGES[activePage] || OverviewPage

  return (
    <div className={`db-layout ${darkMode ? 'db-dark' : ''}`}>
      <DashSidebar
        active={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="db-main">
        <DashTopbar
          darkMode={darkMode}
          onDarkToggle={() => setDarkMode(!darkMode)}
          onMenuOpen={() => setSidebarOpen(true)}
          pageTitle={PAGE_TITLES[activePage]}
        />
        <main className="db-content">
          <ActiveComponent key={activePage} />
        </main>
      </div>
    </div>
  )
}
