export type WindowId =
  | 'welcome'
  | 'about'
  | 'experience'
  | 'stack'
  | 'resume'
  | 'contact'
  | 'terminal'
  | 'makermemo'
  | 'vibekit'
  | 'securescope'

export type AppWindowId = Exclude<WindowId, 'welcome'>

export type Rail = 'left' | 'right'

export interface WindowMeta {
  id: WindowId
  label: string
  title: string
  path: string
  icon: string
  iconTone: 'primary' | 'ink' | 'secondary' | 'terminal'
  rail: Rail | null
  category?: string
  order: number
}

export interface StatItem {
  value: string
  label: string
}

export interface EducationItem {
  institution: string
  location: string
  degree: string
  result: string
  period: string
}

export interface ExperienceHighlight {
  name: string
  description: string
}

export interface ExperienceRole {
  role: string
  organization: string
  location: string
  period: string
  preview: string
  highlights?: ExperienceHighlight[]
  bullets?: string[]
}

export interface ProjectCard {
  title: string
  description: string
}

export interface Project {
  id: 'makermemo' | 'vibekit' | 'securescope'
  name: string
  tagline: string
  preview: string
  overview: string[]
  stack: string[]
  github: string
  live: string
  built: ProjectCard[]
  architecture: ProjectCard[]
}

export interface SkillShelf {
  number: string
  title: string
  items: string[]
}

export interface CertificationItem {
  title: string
  detail: string
  url?: string
}

export interface ContactChannel {
  label: string
  value: string
  href: string
  icon: string
  external?: boolean
}

export interface TerminalLine {
  prompt?: boolean
  tone?: 'default' | 'success' | 'accent' | 'muted'
  text: string
}

export interface TerminalCommand {
  command: string
  response: string[]
  opens?: WindowId
}
