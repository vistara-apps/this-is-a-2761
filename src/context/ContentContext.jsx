import React, { createContext, useContext, useState } from 'react'

const ContentContext = createContext()

export const useContent = () => {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used within ContentProvider')
  }
  return context
}

export const ContentProvider = ({ children }) => {
  const [contentItems, setContentItems] = useState([
    {
      contentId: '1',
      userId: '1',
      platformSource: 'blog',
      title: 'The Future of AI in Content Creation',
      originalContent: 'Artificial Intelligence is revolutionizing how we create and consume content. From automated writing to personalized recommendations, AI is becoming an indispensable tool for creators worldwide...',
      repurposedContent: [
        {
          platform: 'twitter',
          content: '🚀 AI is revolutionizing content creation! From automated writing to personalized recommendations, it\'s becoming indispensable for creators. What\'s your experience with AI tools? #AI #ContentCreation'
        }
      ],
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
      assetUrl: null,
      ctas: [
        {
          ctaId: '1',
          text: 'Read Full Article',
          url: 'https://example.com/ai-content',
          type: 'readmore'
        }
      ]
    },
    {
      contentId: '2',
      userId: '1',
      platformSource: 'twitter',
      title: 'Quick tip about productivity',
      originalContent: 'Pro tip: Start your day by tackling the most challenging task first. Your brain is fresh, and you\'ll feel accomplished for the rest of the day! 💪 #productivity',
      repurposedContent: [
        {
          platform: 'linkedin',
          content: 'Productivity Insight: Begin each day by addressing your most challenging task first. When your cognitive resources are at their peak, you\'re better equipped to handle complex problems. This approach not only ensures quality work but also creates a sense of accomplishment that fuels the rest of your day.'
        }
      ],
      createdAt: '2024-01-14T08:30:00Z',
      updatedAt: '2024-01-14T08:30:00Z',
      assetUrl: null,
      ctas: []
    },
    {
      contentId: '3',
      userId: '1',
      platformSource: 'instagram',
      title: 'Behind the scenes video',
      originalContent: 'Behind the scenes of our latest product photoshoot! 📸✨',
      repurposedContent: [],
      createdAt: '2024-01-13T16:45:00Z',
      updatedAt: '2024-01-13T16:45:00Z',
      assetUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
      ctas: [
        {
          ctaId: '2',
          text: 'Shop Now',
          url: 'https://example.com/shop',
          type: 'purchase'
        }
      ]
    }
  ])

  const [analyticsData, setAnalyticsData] = useState([
    {
      dataId: '1',
      userId: '1',
      contentId: '1',
      platform: 'blog',
      metrics: { views: 1250, likes: 89, shares: 23, clicks: 156 },
      timestamp: '2024-01-15T10:00:00Z'
    },
    {
      dataId: '2',
      userId: '1',
      contentId: '2',
      platform: 'twitter',
      metrics: { views: 5420, likes: 234, shares: 89, clicks: 67 },
      timestamp: '2024-01-14T08:30:00Z'
    },
    {
      dataId: '3',
      userId: '1',
      contentId: '3',
      platform: 'instagram',
      metrics: { views: 3200, likes: 456, shares: 78, clicks: 123 },
      timestamp: '2024-01-13T16:45:00Z'
    }
  ])

  const addContentItem = (newContent) => {
    const contentItem = {
      ...newContent,
      contentId: Date.now().toString(),
      userId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      repurposedContent: [],
      ctas: []
    }
    setContentItems(prev => [contentItem, ...prev])
    return contentItem
  }

  const updateContentItem = (contentId, updates) => {
    setContentItems(prev =>
      prev.map(item =>
        item.contentId === contentId
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    )
  }

  const addRepurposedContent = (contentId, platform, content) => {
    setContentItems(prev =>
      prev.map(item =>
        item.contentId === contentId
          ? {
              ...item,
              repurposedContent: [
                ...item.repurposedContent.filter(r => r.platform !== platform),
                { platform, content }
              ],
              updatedAt: new Date().toISOString()
            }
          : item
      )
    )
  }

  const addCTA = (contentId, cta) => {
    const newCTA = {
      ...cta,
      ctaId: Date.now().toString(),
      createdAt: new Date().toISOString()
    }
    
    setContentItems(prev =>
      prev.map(item =>
        item.contentId === contentId
          ? {
              ...item,
              ctas: [...item.ctas, newCTA],
              updatedAt: new Date().toISOString()
            }
          : item
      )
    )
  }

  return (
    <ContentContext.Provider value={{
      contentItems,
      analyticsData,
      addContentItem,
      updateContentItem,
      addRepurposedContent,
      addCTA
    }}>
      {children}
    </ContentContext.Provider>
  )
}