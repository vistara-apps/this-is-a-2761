import React, { useState } from 'react'
import { Repeat, Wand2, Copy, Send } from 'lucide-react'
import Card from '../components/Card'
import CTAButton from '../components/CTAButton'
import { useContent } from '../context/ContentContext'

const Repurpose = () => {
  const { contentItems, addRepurposedContent, addCTA } = useContent()
  const [selectedContent, setSelectedContent] = useState(null)
  const [targetPlatforms, setTargetPlatforms] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState({})
  const [showCTAForm, setShowCTAForm] = useState(false)
  const [ctaForm, setCTAForm] = useState({ text: '', url: '', type: 'default' })

  const platforms = [
    { id: 'twitter', name: 'Twitter', maxLength: 280 },
    { id: 'instagram', name: 'Instagram', maxLength: 2200 },
    { id: 'linkedin', name: 'LinkedIn', maxLength: 3000 },
    { id: 'facebook', name: 'Facebook', maxLength: 63206 }
  ]

  const handlePlatformToggle = (platformId) => {
    setTargetPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  const generateRepurposedContent = async () => {
    if (!selectedContent || targetPlatforms.length === 0) return

    setIsGenerating(true)
    setGeneratedContent({})

    // Simulate AI content generation
    await new Promise(resolve => setTimeout(resolve, 2000))

    const generated = {}
    
    targetPlatforms.forEach(platform => {
      const platformConfig = platforms.find(p => p.id === platform)
      
      // Mock AI-generated content based on platform
      switch (platform) {
        case 'twitter':
          generated[platform] = `🚀 ${selectedContent.title.slice(0, 50)}...\n\n${selectedContent.originalContent.slice(0, 180)}...\n\n#ContentCreation #AI`
          break
        case 'instagram':
          generated[platform] = `✨ ${selectedContent.title}\n\n${selectedContent.originalContent.slice(0, 300)}...\n\n#contentcreator #socialmedia #inspiration`
          break
        case 'linkedin':
          generated[platform] = `${selectedContent.title}\n\n${selectedContent.originalContent.slice(0, 500)}...\n\nWhat are your thoughts on this? Let me know in the comments!\n\n#ProfessionalDevelopment #Innovation`
          break
        case 'facebook':
          generated[platform] = `${selectedContent.title}\n\n${selectedContent.originalContent}\n\nI'd love to hear your perspective on this topic!`
          break
        default:
          generated[platform] = selectedContent.originalContent
      }
    })

    setGeneratedContent(generated)
    setIsGenerating(false)
  }

  const handleSaveRepurposed = (platform, content) => {
    addRepurposedContent(selectedContent.contentId, platform, content)
    // Remove from generated content to show it's been saved
    setGeneratedContent(prev => {
      const updated = { ...prev }
      delete updated[platform]
      return updated
    })
  }

  const handleAddCTA = () => {
    if (ctaForm.text && ctaForm.url) {
      addCTA(selectedContent.contentId, ctaForm)
      setCTAForm({ text: '', url: '', type: 'default' })
      setShowCTAForm(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">AI Content Repurposing</h1>
        <p className="text-text-secondary mt-2">
          Transform your content for different platforms with AI assistance
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Content Selection */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-semibold text-text-primary mb-4">Select Content to Repurpose</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {contentItems.map(item => (
                <div
                  key={item.contentId}
                  onClick={() => setSelectedContent(item)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedContent?.contentId === item.contentId
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3 className="font-medium text-text-primary">{item.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">
                    {item.originalContent.slice(0, 100)}...
                  </p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-text-secondary capitalize">
                      {item.platformSource}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Selection */}
          {selectedContent && (
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Target Platforms</h2>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map(platform => (
                  <button
                    key={platform.id}
                    onClick={() => handlePlatformToggle(platform.id)}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      targetPlatforms.includes(platform.id)
                        ? 'bg-primary text-white'
                        : 'bg-gray-50 text-text-primary hover:bg-gray-100'
                    }`}
                  >
                    <div className="font-medium">{platform.name}</div>
                    <div className="text-xs opacity-80">
                      Max {platform.maxLength} chars
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={generateRepurposedContent}
                disabled={targetPlatforms.length === 0 || isGenerating}
                className="w-full mt-4 flex items-center justify-center space-x-2 bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="h-5 w-5" />
                    <span>Generate Repurposed Content</span>
                  </>
                )}
              </button>
            </Card>
          )}
        </div>

        {/* Generated Content */}
        <div className="space-y-6">
          {selectedContent && (
            <Card>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Original Content</h2>
              <div className="space-y-3">
                <h3 className="font-medium">{selectedContent.title}</h3>
                <p className="text-sm text-text-secondary">{selectedContent.originalContent}</p>
                {selectedContent.assetUrl && (
                  <img 
                    src={selectedContent.assetUrl} 
                    alt="Content asset"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                )}
              </div>

              {/* CTA Management */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-text-primary">Call-to-Actions</h3>
                  <button
                    onClick={() => setShowCTAForm(true)}
                    className="text-sm text-primary hover:text-blue-600"
                  >
                    Add CTA
                  </button>
                </div>

                {selectedContent.ctas.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedContent.ctas.map(cta => (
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

                {showCTAForm && (
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="text"
                      placeholder="CTA Text (e.g., 'Learn More')"
                      value={ctaForm.text}
                      onChange={(e) => setCTAForm(prev => ({...prev, text: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-200 rounded focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="url"
                      placeholder="URL"
                      value={ctaForm.url}
                      onChange={(e) => setCTAForm(prev => ({...prev, url: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-200 rounded focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <select
                      value={ctaForm.type}
                      onChange={(e) => setCTAForm(prev => ({...prev, type: e.target.value}))}
                      className="w-full px-3 py-2 border border-gray-200 rounded focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="default">Default</option>
                      <option value="purchase">Purchase</option>
                      <option value="signup">Sign Up</option>
                      <option value="readmore">Read More</option>
                    </select>
                    <div className="flex space-x-2">
                      <button
                        onClick={handleAddCTA}
                        className="px-4 py-2 bg-primary text-white rounded hover:bg-blue-600"
                      >
                        Add CTA
                      </button>
                      <button
                        onClick={() => setShowCTAForm(false)}
                        className="px-4 py-2 bg-gray-200 text-text-primary rounded hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Generated Content Display */}
          {Object.keys(generatedContent).length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-text-primary">Generated Content</h2>
              {Object.entries(generatedContent).map(([platform, content]) => (
                <Card key={platform}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-text-primary capitalize">{platform}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => navigator.clipboard.writeText(content)}
                          className="p-2 text-text-secondary hover:text-text-primary"
                        >
                          <Copy className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleSaveRepurposed(platform, content)}
                          className="p-2 text-primary hover:text-blue-600"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm whitespace-pre-wrap">{content}</p>
                      <div className="mt-2 text-xs text-text-secondary">
                        {content.length} characters
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Repurpose