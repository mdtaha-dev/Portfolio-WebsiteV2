import type { ContactChannel } from '../types'
import { profile } from './profile'

export const contactChannels: ContactChannel[] = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedin,
    icon: 'work',
    external: true,
  },
  {
    label: 'GitHub',
    value: profile.githubLabel,
    href: profile.github,
    icon: 'code',
    external: true,
  },
]
