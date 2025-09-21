import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg-custom shadow-card border border-gray-100'
  
  const variants = {
    default: 'p-6',
    elevated: 'p-6 shadow-lg',
    interactive: 'p-6 cursor-pointer hover:shadow-lg transition-shadow duration-200'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div 
      className={classes} 
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card