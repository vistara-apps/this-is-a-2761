import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Analytics from './pages/Analytics'
import Repurpose from './pages/Repurpose'
import Settings from './pages/Settings'
import { ContentProvider } from './context/ContentContext'
import { UserProvider } from './context/UserContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'repurpose':
        return <Repurpose />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <UserProvider>
      <ContentProvider>
        <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderPage()}
        </AppShell>
      </ContentProvider>
    </UserProvider>
  )
}

export default App