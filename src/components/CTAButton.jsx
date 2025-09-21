import React from 'react'
import { ExternalLink, ShoppingCart, UserPlus, BookOpen } from 'lucide-react'

const CTAButton = ({ 
  variant = 'primary', 
  type = 'default',
  text, 
  url, 
  onClick,
  className = '' 
}) => {
  const baseClasses = 'inline-flex items-center space-x-2 px-4 py-2 rounded-md-custom font-medium transition-colors duration-200'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-blue-600',
    secondary: 'bg-accent text-white hover:bg-green-600',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white'
  }
  
  const getIcon = () => {
    switch (type) {
      case 'purchase':
        return <ShoppingCart className="h-4 w-4" />
      case 'signup':
        return <UserPlus className="h-4 w-4" />
      case 'readmore':
        return <BookOpen className="h-4 w-4" />
      default:
        return <ExternalLink className="h-4 w-4" />
    }
  }
  
  const handleClick = () => {
    if (onClick) {
      onClick()
    } else if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }
  
  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {getIcon()}
      <span>{text}</span>
    </button>
  )
}

export default CTAButton