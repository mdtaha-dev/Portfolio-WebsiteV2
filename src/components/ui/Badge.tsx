import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  tone?: 'secondary' | 'primary-container' | 'lowest' | 'success'
  className?: string
}

const tones = {
  secondary: 'bg-secondary text-on-secondary',
  'primary-container': 'bg-primary-container text-on-primary-container',
  lowest: 'bg-surface-container-lowest text-ink',
  success: 'bg-primary-container text-on-primary-container',
}

export function Badge({ children, tone = 'secondary', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-sm py-xs rounded-sm border-2 border-ink font-label text-label-sm ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
