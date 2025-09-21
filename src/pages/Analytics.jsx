import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, Eye, Heart, Share, MousePointer } from 'lucide-react'
import Card from '../components/Card'
import { useContent } from '../context/ContentContext'

const Analytics = () => {
  const { contentItems, analyticsData } = useContent()
  const [dateRange, setDateRange] = useState('7days')

  // Calculate totals
  const totalMetrics = analyticsData.reduce(
    (acc, data) => ({
      views: acc.views + data.metrics.views,
      likes: acc.likes + data.metrics.likes,
      shares: acc.shares + data.metrics.shares,
      clicks: acc.clicks + data.metrics.clicks
    }),
    { views: 0, likes: 0, shares: 0, clicks: 0 }
  )

  // Platform breakdown
  const platformData = analyticsData.reduce((acc, data) => {
    const platform = data.platform
    if (!acc[platform]) {
      acc[platform] = { views: 0, engagement: 0 }
    }
    acc[platform].views += data.metrics.views
    acc[platform].engagement += data.metrics.likes + data.metrics.shares + data.metrics.clicks
    return acc
  }, {})

  const platformChartData = Object.entries(platformData).map(([platform, data]) => ({
    platform: platform.charAt(0).toUpperCase() + platform.slice(1),
    views: data.views,
    engagement: data.engagement
  }))

  // Engagement rate by content
  const contentPerformance = contentItems.map(item => {
    const analytics = analyticsData.find(a => a.contentId === item.contentId)
    if (!analytics) return null
    
    const engagementRate = analytics.metrics.views > 0 
      ? ((analytics.metrics.likes + analytics.metrics.shares + analytics.metrics.clicks) / analytics.metrics.views * 100).toFixed(1)
      : 0
    
    return {
      title: item.title.slice(0, 30) + '...',
      views: analytics.metrics.views,
      engagement: analytics.metrics.likes + analytics.metrics.shares + analytics.metrics.clicks,
      engagementRate: parseFloat(engagementRate),
      platform: item.platformSource
    }
  }).filter(Boolean)

  // Time series data (mock)
  const timeSeriesData = [
    { date: '2024-01-10', views: 1200, engagement: 89 },
    { date: '2024-01-11', views: 1890, engagement: 134 },
    { date: '2024-01-12', views: 2100, engagement: 167 },
    { date: '2024-01-13', views: 3200, engagement: 234 },
    { date: '2024-01-14', views: 5420, engagement: 345 },
    { date: '2024-01-15', views: 4560, engagement: 298 }
  ]

  const COLORS = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B']

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Analytics Dashboard</h1>
          <p className="text-text-secondary mt-2">
            Track your content performance across all platforms
          </p>
        </div>
        
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="7days">Last 7 days</option>
          <option value="30days">Last 30 days</option>
          <option value="90days">Last 90 days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Views</p>
              <p className="text-2xl font-bold text-text-primary">{totalMetrics.views.toLocaleString()}</p>
              <p className="text-accent text-sm flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +12.5%
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Eye className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Likes</p>
              <p className="text-2xl font-bold text-text-primary">{totalMetrics.likes.toLocaleString()}</p>
              <p className="text-accent text-sm flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +8.3%
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-full">
              <Heart className="h-6 w-6 text-red-500" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Shares</p>
              <p className="text-2xl font-bold text-text-primary">{totalMetrics.shares.toLocaleString()}</p>
              <p className="text-red-500 text-sm flex items-center mt-1">
                <TrendingDown className="h-4 w-4 mr-1" />
                -2.1%
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <Share className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Clicks</p>
              <p className="text-2xl font-bold text-text-primary">{totalMetrics.clicks.toLocaleString()}</p>
              <p className="text-accent text-sm flex items-center mt-1">
                <TrendingUp className="h-4 w-4 mr-1" />
                +15.7%
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-full">
              <MousePointer className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform Performance */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Platform Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="platform" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="views" fill="#3B82F6" name="Views" />
              <Bar dataKey="engagement" fill="#10B981" name="Engagement" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Engagement Over Time */}
        <Card>
          <h2 className="text-xl font-semibold text-text-primary mb-4">Engagement Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).getMonth() + 1 + '/' + new Date(date).getDate()} />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="views" stroke="#3B82F6" strokeWidth={2} name="Views" />
              <Line type="monotone" dataKey="engagement" stroke="#10B981" strokeWidth={2} name="Engagement" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Content Performance Table */}
      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Content Performance</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-text-primary">Content</th>
                <th className="text-left py-3 px-4 font-medium text-text-primary">Platform</th>
                <th className="text-right py-3 px-4 font-medium text-text-primary">Views</th>
                <th className="text-right py-3 px-4 font-medium text-text-primary">Engagement</th>
                <th className="text-right py-3 px-4 font-medium text-text-primary">Rate</th>
              </tr>
            </thead>
            <tbody>
              {contentPerformance
                .sort((a, b) => b.engagementRate - a.engagementRate)
                .map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 text-text-primary">{item.title}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2 py-1 text-xs rounded-full bg-gray-100 text-text-secondary capitalize">
                      {item.platform}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-text-primary">{item.views.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-text-primary">{item.engagement.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`font-medium ${item.engagementRate > 5 ? 'text-accent' : 'text-text-secondary'}`}>
                      {item.engagementRate}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Platform Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Platform Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={platformChartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="views"
              >
                {platformChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-4">
            {platformChartData.map((entry, index) => (
              <div key={entry.platform} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-text-secondary">{entry.platform}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Key Insights</h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-primary mb-2">Best Performing Platform</h3>
              <p className="text-sm text-text-primary">
                {platformChartData.length > 0 && 
                  platformChartData.reduce((prev, current) => 
                    (prev.engagement > current.engagement) ? prev : current
                  ).platform
                } is your top platform with the highest engagement rate.
              </p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-accent mb-2">Growth Opportunity</h3>
              <p className="text-sm text-text-primary">
                Your content repurposing is working well. Consider creating more content similar to your top performers.
              </p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-medium text-yellow-600 mb-2">Optimization Tip</h3>
              <p className="text-sm text-text-primary">
                Add more call-to-action buttons to increase click-through rates on your high-view content.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Analytics