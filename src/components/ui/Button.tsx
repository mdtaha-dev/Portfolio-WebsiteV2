import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Icon } from './Icon'
import { EASE_OUT } from '../../lib/motion'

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

// Motion's HTML props redeclare a few DOM event handlers with incompatible types.
type MotionConflicts =
  | 'onAnimationStart'
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onDragEnter'
  | 'onDragLeave'
  | 'onDragOver'
  | 'onDrop'

const sizeClasses = {
  sm: 'px-lg py-sm text-label-md',
  md: 'px-xl py-md text-label-lg',
  lg: 'px-xl py-md text-label-lg',
}

const tap = { x: 3, y: 3, boxShadow: '0px 0px 0 #171A17' }

export function Button({
  variant = 'primary',
  icon,
  children,
  className = '',
  size = 'md',
  ...props
}: SharedProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, MotionConflicts>) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      type="button"
      whileTap={reduce ? undefined : tap}
      transition={{ duration: 0.15, ease: EASE_OUT }}
      className={`inline-flex items-center justify-center gap-sm border-2 border-ink rounded-md os-btn-shadow font-label focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="text-title-md" />}
      <span>{children}</span>
    </motion.button>
  )
}

export function ButtonLink({
  variant = 'secondary',
  icon,
  children,
  className = '',
  size = 'md',
  ...props
}: SharedProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, MotionConflicts>) {
  const reduce = useReducedMotion()
  return (
    <motion.a
      whileTap={reduce ? undefined : tap}
      transition={{ duration: 0.15, ease: EASE_OUT }}
      className={`inline-flex items-center justify-center gap-sm border-2 border-ink rounded-md os-btn-shadow font-label focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} className="text-title-md" />}
      <span>{children}</span>
    </motion.a>
  )
}
