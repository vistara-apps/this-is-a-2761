import React from 'react'
import { Twitter, Instagram, Linkedin, Globe } from 'lucide-react'

const SocialConnectButton = ({ 
  platform, 
  connected, 
  username, 
  onConnect, 
  onDisconnect 
}) => {
  const platformConfig = {
    twitter: {
      icon: Twitter,
      name: 'Twitter',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    instagram: {
      icon: Instagram,
      name: 'Instagram',
      color: 'text-pink-500',
      bgColor: 'bg-pink-50'
    },
    linkedin: {
      icon: Linkedin,
      name: 'LinkedIn',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50'
    },
    blog: {
      icon: Globe,
      name: 'Blog/RSS',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    }
  }
  
  const config = platformConfig[platform]
  const Icon = config.icon
  
  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-full ${config.bgColor}`}>
          <Icon className={`h-5 w-5 ${config.color}`} />
        </div>
        <div>
          <h3 className="font-medium text-text-primary">{config.name}</h3>
          {connected && username && (
            <p className="text-sm text-text-secondary">{username}</p>
          )}
        </div>
      </div>
      
      <div>
        {connected ? (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-accent font-medium">Connected</span>
            <button
              onClick={onDisconnect}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={onConnect}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            Connect
          </button>
        )}
      </div>
    </div>
  )
}

export default SocialConnectButton