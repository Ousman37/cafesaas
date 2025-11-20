// cafesaas/app/components/logo/Logo.tsx

'use client'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl'
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Coffee Cup Icon */}
      <svg 
        className="text-current" 
        width={size === 'sm' ? '24' : size === 'md' ? '32' : '40'} 
        height={size === 'sm' ? '24' : size === 'md' ? '32' : '40'} 
        viewBox="0 0 24 24" 
        fill="currentColor"
      >
        <path d="M2 21h18v-2H2v2zm2-10h2v5H4v-5zm6 0h2v5h-2v-5zm6 0h2v5h-2v-5zM12 2l-5 5h10l-5-5z"/>
      </svg>
      <span className={`font-bold ${sizeClasses[size]} text-current`}>
        Cafe<span className="text-amber-500">OS</span>
      </span>
    </div>
  )
}