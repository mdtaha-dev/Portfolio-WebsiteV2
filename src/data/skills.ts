import type { SkillShelf } from '../types'

export const skillsHeader = {
  subtitle: 'Technologies & Platforms',
  shelfLabel: '6 shelves',
} as const

export const skillShelves: SkillShelf[] = [
  { number: '01', title: 'Languages', items: ['Python', 'JavaScript', 'C++'] },
  {
    number: '02',
    title: 'Frameworks',
    items: ['React', 'React Native', 'Next.js', 'FastAPI', 'Tailwind CSS'],
  },
  {
    number: '03',
    title: 'AI',
    items: [
      'LLM API integration (Sarvam, Groq)',
      'speech-to-text',
      'text-to-speech',
      'structured JSON output',
    ],
  },
  { number: '04', title: 'Databases', items: ['PostgreSQL', 'MySQL'] },
  {
    number: '05',
    title: 'Cloud & Deployment',
    items: ['Azure', 'AWS', 'Vercel', 'Netlify', 'Render'],
  },
  {
    number: '06',
    title: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Docker', 'Linux'],
  },
]
