import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon } from './Icon'

type Variant = 'primary' | 'secondary' | 'terminal'

const variantClasses: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-surface-container-lowest text-ink',
  terminal: 'bg-terminal-bg text-terminal-fg',
}

interface SharedProps {
  variant?: Variant
  icon?: string
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'px-lg py-sm text-label-md',
  md: 'px-xl py-md text-label-lg',
  lg: 'px-xl py-md text-label-lg',
}

export function Button({
  variant = 'primary',
  icon,
  children,
  className = '',
  size = 'md',
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-sm border-2 border-ink rounded-md os-btn-shadow font-label focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="text-title-md" />}
      <span>{children}</span>
    </button>
  )
}

export function ButtonLink({
  variant = 'secondary',
  icon,
  children,
  className = '',
  size = 'md',
  ...props
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-sm border-2 border-ink rounded-md os-btn-shadow font-label focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="text-title-md" />}
      <span>{children}</span>
    </a>
  )
}
