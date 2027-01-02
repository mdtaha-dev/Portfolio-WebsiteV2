import type { WindowMeta } from '../types'

export type { AppWindowId, WindowId } from '../types'

// Single registry: desktop rails, taskbar, All Windows launcher, mobile app
// grid, Terminal `open` commands and URL hash deep links all read from here.
export const windowRegistry: WindowMeta[] = [
  {
    id: 'welcome',
    label: 'welcome.md',
    title: 'welcome.md',
    path: '~/taha',
    icon: 'description',
    iconTone: 'ink',
    rail: null,
    order: 0,
  },
  {
    id: 'makermemo',
    label: 'MakerMemo',
    title: 'MakerMemo',
    path: '~/projects/makermemo',
    icon: 'folder',
    iconTone: 'primary',
    rail: 'left',
    category: 'Project',
    order: 1,
  },
  {
    id: 'vibekit',
    label: 'VibeKit',
    title: 'VibeKit Studio',
    path: '~/projects/vibekit',
    icon: 'folder',
    iconTone: 'primary',
    rail: 'left',
    category: 'Project',
    order: 2,
  },
  {
    id: 'securescope',
    label: 'SecureScope',
    title: 'SecureScope',
    path: '~/projects/securescope',
    icon: 'folder',
    iconTone: 'primary',
    rail: 'left',
    category: 'Project',
    order: 3,
  },
  {
    id: 'experience',
    label: 'Experience',
    title: 'Experience',
    path: '~/taha/experience.log',
    icon: 'description',
    iconTone: 'ink',
    rail: 'left',
    order: 4,
  },
  {
    id: 'about',
    label: 'About',
    title: 'About',
    path: '~/taha/about.md',
    icon: 'person',
    iconTone: 'ink',
    rail: 'right',
    order: 5,
  },
  {
    id: 'stack',
    label: 'Stack',
    title: 'Stack',
    path: '~/taha/stack.json',
    icon: 'layers',
    iconTone: 'primary',
    rail: 'right',
    order: 6,
  },
  {
    id: 'resume',
    label: 'Resume',
    title: 'resume.pdf',
    path: '~/taha/resume.pdf',
    icon: 'article',
    iconTone: 'ink',
    rail: 'right',
    order: 7,
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'new message',
    path: 'Contact',
    icon: 'mail',
    iconTone: 'secondary',
    rail: 'right',
    order: 8,
  },
  {
    id: 'terminal',
    label: 'Terminal',
    title: 'Terminal — zsh',
    path: 'taha@taha.dev:~',
    icon: 'terminal',
    iconTone: 'terminal',
    rail: null,
    order: 9,
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Projects',
    path: '~/projects',
    icon: 'folder_open',
    iconTone: 'primary',
    rail: null,
    order: 10,
  },
]

export const windowById = Object.fromEntries(
  windowRegistry.map((w) => [w.id, w]),
) as Record<WindowMeta['id'], WindowMeta>

export const leftRailWindows = windowRegistry
  .filter((w) => w.rail === 'left')
  .sort((a, b) => a.order - b.order)

export const rightRailWindows = windowRegistry
  .filter((w) => w.rail === 'right')
  .sort((a, b) => a.order - b.order)

export const allWindows = windowRegistry
  .slice()
  .sort((a, b) => a.order - b.order)

export const appWindows = allWindows.filter((w) => w.id !== 'welcome')
