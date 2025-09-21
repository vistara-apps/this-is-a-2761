import React, { useState } from 'react'
import { User, CreditCard, Bell, Shield, Palette } from 'lucide-react'
import Card from '../components/Card'
import SocialConnectButton from '../components/SocialConnectButton'
import { useUser } from '../context/UserContext'

const Settings = () => {
  const { user, connectAccount, disconnectAccount } = useUser()
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'connections', label: 'Connections', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'security', label: 'Security', icon: Shield }
  ]

  const handleConnect = (platform) => {
    // Simulate OAuth flow
    const mockUsernames = {
      twitter: '@creator_connected',
      instagram: '@creator_ig_new',
      linkedin: 'creator-linkedin',
      blog: 'newblog.creator.com'
    }
    connectAccount(platform, mockUsernames[platform])
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user.email}
                  readOnly
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Subscription Plan
                </label>
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">
                    {user.subscriptionTier}
                  </span>
                  <button className="text-primary hover:text-blue-600 text-sm">
                    Upgrade Plan
                  </button>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Display Name
              </label>
              <input
                type="text"
                placeholder="Your display name"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bio
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about yourself..."
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
              Save Changes
            </button>
          </div>
        )
        
      case 'billing':
        return (
          <div className="space-y-6">
            {/* Current Plan */}
            <div className="p-6 border border-primary rounded-lg bg-blue-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary">{user.subscriptionTier} Plan</h3>
                  <p className="text-text-secondary mt-1">
                    {user.subscriptionTier === 'Pro' ? '$29/month' : user.subscriptionTier === 'Business' ? '$79/month' : 'Free'}
                  </p>
                </div>
                <button className="text-primary hover:text-blue-600 font-medium">
                  Change Plan
                </button>
              </div>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">∞</div>
                  <div className="text-sm text-text-secondary">Content Items</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">5</div>
                  <div className="text-sm text-text-secondary">Connected Platforms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">✓</div>
                  <div className="text-sm text-text-secondary">Advanced Analytics</div>
                </div>
              </div>
            </div>
            
            {/* Billing History */}
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
              <div className="space-y-3">
                {[
                  { date: '2024-01-01', amount: '$29.00', status: 'Paid' },
                  { date: '2023-12-01', amount: '$29.00', status: 'Paid' },
                  { date: '2023-11-01', amount: '$29.00', status: 'Paid' }
                ].map((invoice, index) => (
                  <div key={index} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="font-medium text-text-primary">{invoice.date}</div>
                      <div className="text-sm text-text-secondary">Monthly subscription</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-text-primary">{invoice.amount}</div>
                      <div className="text-sm text-accent">{invoice.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
        
      case 'connections':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Connected Platforms</h3>
              <p className="text-text-secondary mb-6">
                Connect your social media accounts and content sources to aggregate all your content in one place.
              </p>
            </div>
            
            <div className="space-y-4">
              {user.connectedAccounts.map(account => (
                <SocialConnectButton
                  key={account.platform}
                  platform={account.platform}
                  connected={account.connected}
                  username={account.username}
                  onConnect={() => handleConnect(account.platform)}
                  onDisconnect={() => disconnectAccount(account.platform)}
                />
              ))}
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-2">API Rate Limits</h4>
              <p className="text-sm text-yellow-700">
                Please note that some platforms have API rate limits. ContentSpark automatically manages these limits to ensure consistent data synchronization.
              </p>
            </div>
          </div>
        )
        
      case 'preferences':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Content Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text-primary">Auto-sync content</div>
                    <div className="text-sm text-text-secondary">Automatically fetch new content from connected platforms</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text-primary">AI suggestions</div>
                    <div className="text-sm text-text-secondary">Get AI-powered content optimization suggestions</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text-primary">Email notifications</div>
                    <div className="text-sm text-text-secondary">Receive weekly analytics reports</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Default CTA Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Default CTA Text
                  </label>
                  <input
                    type="text"
                    placeholder="Learn More"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Default CTA URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://your-website.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        )
        
      case 'security':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
                  Update Password
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">Two-Factor Authentication</h3>
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-text-primary">Two-factor authentication</div>
                    <div className="text-sm text-text-secondary">Add an extra layer of security to your account</div>
                  </div>
                  <button className="text-primary hover:text-blue-600 font-medium">
                    Enable
                  </button>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-4">API Access</h3>
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="font-medium text-text-primary">API Key</div>
                    <div className="text-sm text-text-secondary">Use this key to access ContentSpark API</div>
                  </div>
                  <button className="text-primary hover:text-blue-600 font-medium">
                    Generate Key
                  </button>
                </div>
                <div className="bg-gray-50 p-3 rounded font-mono text-sm text-text-secondary">
                  cs_live_xxxxxxxxxxxxxxxxxxxx
                </div>
              </div>
            </div>
          </div>
        )
        
      default:
        return null
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-2">
          Manage your account preferences and connected services
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <Card>
            <nav className="space-y-1">
              {tabs.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <Card>
            {renderTabContent()}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Settings