import React, { useState } from 'react'
import { Plus, Search, Filter, Calendar, TrendingUp } from 'lucide-react'
import Card from '../components/Card'
import CTAButton from '../components/CTAButton'
import { useContent } from '../context/ContentContext'
import { useUser } from '../context/UserContext'

const Dashboard = () => {
  const { contentItems, analyticsData } = useContent()
  const { user } = useUser()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('all')

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.originalContent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPlatform = filterPlatform === 'all' || item.platformSource === filterPlatform
    return matchesSearch && matchesPlatform
  })

  const totalEngagement = analyticsData.reduce((sum, data) => 
    sum + data.metrics.likes + data.metrics.shares + data.metrics.clicks, 0
  )

  const totalViews = analyticsData.reduce((sum, data) => sum + data.metrics.views, 0)

  const connectedPlatforms = user.connectedAccounts.filter(account => account.connected)

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Content Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Manage and repurpose your content across all platforms
          </p>
        </div>
        
        <button className="inline-flex items-center space-x-2 bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
          <Plus className="h-5 w-5" />
          <span>Add Content</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Content</p>
              <p className="text-2xl font-bold text-text-primary">{contentItems.length}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Calendar className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Views</p>
              <p className="text-2xl font-bold text-text-primary">{totalViews.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Engagement</p>
              <p className="text-2xl font-bold text-text-primary">{totalEngagement.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-full">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Connected Platforms */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Connected Platforms</h2>
        <div className="flex flex-wrap gap-3">
          {connectedPlatforms.map(account => (
            <div key={account.platform} className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-full">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm font-medium capitalize">{account.platform}</span>
              <span className="text-sm text-text-secondary">{account.username}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-text-secondary" />
          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Platforms</option>
            <option value="blog">Blog</option>
            <option value="twitter">Twitter</option>
            <option value="instagram">Instagram</option>
            <option value="linkedin">LinkedIn</option>
          </select>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredContent.map(item => (
          <Card key={item.contentId} variant="interactive">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-text-secondary capitalize">{item.platformSource}</p>
                </div>
                <div className="text-xs text-text-secondary">
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
              </div>

              {/* Content Preview */}
              <div className="space-y-3">
                {item.assetUrl && (
                  <img 
                    src={item.assetUrl} 
                    alt="Content asset"
                    className="w-full h-32 object-cover rounded-md"
                  />
                )}
                <p className="text-sm text-text-primary line-clamp-3">
                  {item.originalContent}
                </p>
              </div>

              {/* Repurposed Content Count */}
              {item.repurposedContent.length > 0 && (
                <div className="text-sm text-accent">
                  Repurposed for {item.repurposedContent.length} platform{item.repurposedContent.length !== 1 ? 's' : ''}
                </div>
              )}

              {/* CTAs */}
              {item.ctas.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.ctas.map(cta => (
                    <CTAButton
                      key={cta.ctaId}
                      variant="outline"
                      type={cta.type}
                      text={cta.text}
                      url={cta.url}
                      className="text-xs px-3 py-1"
                    />
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {filteredContent.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <p className="text-text-secondary">No content found matching your criteria.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Dashboard