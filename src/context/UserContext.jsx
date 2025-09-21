import React, { createContext, useContext, useState } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: '1',
    email: 'creator@example.com',
    subscriptionTier: 'Pro',
    connectedAccounts: [
      { platform: 'twitter', connected: true, username: '@creator' },
      { platform: 'instagram', connected: true, username: '@creator_insta' },
      { platform: 'linkedin', connected: false, username: '' },
      { platform: 'blog', connected: true, username: 'creator.blog' }
    ],
    createdAt: new Date().toISOString()
  })

  const connectAccount = (platform, username) => {
    setUser(prev => ({
      ...prev,
      connectedAccounts: prev.connectedAccounts.map(account =>
        account.platform === platform
          ? { ...account, connected: true, username }
          : account
      )
    }))
  }

  const disconnectAccount = (platform) => {
    setUser(prev => ({
      ...prev,
      connectedAccounts: prev.connectedAccounts.map(account =>
        account.platform === platform
          ? { ...account, connected: false, username: '' }
          : account
      )
    }))
  }

  return (
    <UserContext.Provider value={{
      user,
      connectAccount,
      disconnectAccount
    }}>
      {children}
    </UserContext.Provider>
  )
}