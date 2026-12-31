import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'makermemo',
    name: 'MakerMemo',
    tagline: 'Turn a 30 second voice update into a post you can stand behind.',
    preview:
      'Voice-to-post drafts with transcript/commit proof links, 100+ backend tests, Docker on Render.',
    overview: [
      'Built a voice-first app for a Sarvam hackathon that turns 30-second updates or typed notes into editable LinkedIn and X drafts in English, Hinglish, Tamil, Kannada and Malayalam.',
      'Linked each supported draft sentence to its proof from the transcript or selected GitHub commits, flagging unsupported claims and numbers before posting.',
      'Added optional Supabase sign-in with saved projects and drafts, protected by row-level security.',
      'Covered the FastAPI backend with 100+ tests and deployed frontend and API as a single Docker service on Render.',
    ],
    stack: ['React', 'FastAPI', 'Supabase', 'Sarvam AI', 'Docker'],
    github: 'https://github.com/mdtaha-dev/MakerMemo',
    live: 'https://makermemo.onrender.com/',
    built: [
      {
        title: 'Multilingual Voice Pipeline',
        description:
          'Sarvam AI speech-to-text supporting English, Hinglish, Tamil, Kannada, and Malayalam 30-second updates.',
      },
      {
        title: 'Citation & Claim Checker',
        description:
          'Links every supported sentence back to transcript timestamps or GitHub commits, and flags unsupported claims and numbers.',
      },
      {
        title: 'Auth, Tests & Deploy',
        description:
          'Optional Supabase sign in with row level security, 100+ FastAPI backend tests, and a single Docker service on Render.',
      },
    ],
    architecture: [
      {
        title: 'Frontend & Auth',
        description:
          'React editor with inline proof links and optional Supabase authentication backed by row level security.',
      },
      {
        title: 'Backend & Infra',
        description:
          'FastAPI + Sarvam AI packaged into a single Docker container deployed on Render with 100+ automated tests.',
      },
    ],
  },
  {
    id: 'vibekit',
    name: 'VibeKit Studio',
    tagline: 'A section-based website builder with live multi-device previews.',
    preview:
      'Section-based website builder with 6 themes, live device previews, and HttpOnly JWT auth.',
    overview: [
      'Built a website builder with six themes, a section-based page editor, auto-save and live desktop, tablet and mobile previews.',
      'Implemented publish/unpublish with public page URLs, view counts and contact form submissions stored in PostgreSQL.',
      'Secured accounts with JWT in HttpOnly cookies and bcrypt hashing; ran the API on Netlify Functions.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'PostgreSQL'],
    github: 'https://github.com/mdtaha-dev/Vibekit-Studio',
    live: 'https://vibe-kit-studio.netlify.app/',
    built: [
      {
        title: 'Section Editor & Themes',
        description:
          'Six switchable themes, section-based editing with auto-save, and live desktop, tablet, and mobile preview frames.',
      },
      {
        title: 'Publishing & Analytics',
        description:
          'One-click publish and unpublish to public URLs with page view counters and captured contact form submissions.',
      },
      {
        title: 'Cookie-Based JWT Auth',
        description:
          'Stateless JWT sessions stored in HttpOnly cookies backed by PostgreSQL and Netlify Functions.',
      },
    ],
    architecture: [
      {
        title: 'Client & Preview Engine',
        description:
          'React, Vite, and Tailwind CSS powering the live section editor and desktop, tablet, and mobile previews.',
      },
      {
        title: 'API & Persistence',
        description:
          'PostgreSQL database accessed via Netlify Functions with HttpOnly JWT authentication.',
      },
    ],
  },
  {
    id: 'securescope',
    name: 'SecureScope',
    tagline: 'Turn raw server and auth logs into a structured threat report.',
    preview:
      'Raw server/auth log analyzer returning structured threat reports with severity ratings.',
    overview: [
      'Reading raw server and auth logs is slow and error-prone. Built an app that sends them to the Groq API and returns structured threat reports.',
      'Reports rate severity, flag suspicious log lines and recommend actions.',
    ],
    stack: ['React', 'FastAPI', 'Python', 'Groq API'],
    github: 'https://github.com/mdtaha-dev/SecureScope',
    live: 'https://securescope.vercel.app/',
    built: [
      {
        title: 'Log Parser & Triage',
        description:
          'Normalizes raw server and auth log lines before sending structured context for threat analysis.',
      },
      {
        title: 'Severity & Flagged Lines',
        description:
          'Assigns clear severity ratings and maps each finding directly back to the exact offending log line.',
      },
      {
        title: 'Recommended Actions',
        description:
          'Generates actionable remediation steps so engineers can respond without sifting through noise.',
      },
    ],
    architecture: [
      {
        title: 'Frontend',
        description:
          'React UI for pasting raw logs, inspecting flagged lines, and reviewing severity-grouped reports.',
      },
      {
        title: 'Analysis Engine',
        description:
          'FastAPI and Python service calling the Groq API for fast, structured threat classification.',
      },
    ],
  },
]

// Illustrative UI sample data — explicitly labeled as examples in the interface.
// No invented performance metrics, test counts, or view counts.
export const makerMemoSample = {
  audioFile: 'voice_update.wav',
  audioMeta: '00:30 · Hinglish',
  draftTitle: 'LinkedIn / X Draft',
  draftMeta: 'editable',
  verified: {
    badge: 'VERIFIED',
    reference: 'proof: transcript or GitHub commit',
    text: 'Shipped 100+ backend tests and single-container Docker deploy on Render.',
  },
  flagged: {
    badge: 'FLAGGED',
    label: 'unverified number',
    text: 'Unsupported claim flagged before posting.',
  },
} as const

export const vibeKitSample = {
  devices: [
    { id: 'desktop', label: 'Desktop', icon: 'desktop_windows' },
    { id: 'tablet', label: 'Tablet', icon: 'tablet_mac' },
    { id: 'smartphone', label: 'Smartphone', icon: 'smartphone' },
  ],
  sections: [
    { number: '01', title: 'HERO SECTION', detail: 'Studio Landing Header' },
    { number: '02', title: 'FEATURES GRID', detail: '' },
    { number: '03', title: 'CONTACT FORM', detail: '' },
  ],
  autosaved: 'auto-saved',
  published: 'Published',
  viewsLabel: 'View count',
  submissionsLabel: 'Contact form submissions',
  themes: [
    {
      id: 'forest',
      color: '#1F6F50',
      heroBg: '#F6F3EA',
      eyebrow: '#1F6F50',
      title: '#171A17',
      ctaBg: '#FF8A3D',
      ctaText: '#171A17',
      cardBg: '#F1EEE5',
      accent: '#1F6F50',
    },
    {
      id: 'tangerine',
      color: '#FF8A3D',
      heroBg: '#FF8A3D',
      eyebrow: '#171A17',
      title: '#171A17',
      ctaBg: '#171A17',
      ctaText: '#F6F3EA',
      cardBg: '#F6F3EA',
      accent: '#171A17',
    },
    {
      id: 'mono',
      color: '#171A17',
      heroBg: '#171A17',
      eyebrow: '#A5F3CC',
      title: '#F6F3EA',
      ctaBg: '#F6F3EA',
      ctaText: '#171A17',
      cardBg: '#EBE8DF',
      accent: '#171A17',
    },
    {
      id: 'mint',
      color: '#A5F3CC',
      heroBg: '#A5F3CC',
      eyebrow: '#002114',
      title: '#002114',
      ctaBg: '#1F6F50',
      ctaText: '#FFFFFF',
      cardBg: '#F6F3EA',
      accent: '#1F6F50',
    },
    {
      id: 'paper',
      color: '#FFFFFF',
      heroBg: '#FFFFFF',
      eyebrow: '#1F6F50',
      title: '#171A17',
      ctaBg: '#1F6F50',
      ctaText: '#FFFFFF',
      cardBg: '#F6F3EA',
      accent: '#1F6F50',
    },
    {
      id: 'stone',
      color: '#E5E2DA',
      heroBg: '#E5E2DA',
      eyebrow: '#171A17',
      title: '#171A17',
      ctaBg: '#FF8A3D',
      ctaText: '#171A17',
      cardBg: '#F1EEE5',
      accent: '#3F4943',
    },
  ],
} as const

export const secureScopeSample = {
  logTitle: 'auth.log — 4 lines',
  severityBadge: 'HIGH SEVERITY',
  logLines: [
    { text: '02:14:01 [ok] user=taha ip=10.0.0.4', flagged: false },
    { text: '02:14:08 [ok] GET /api/health 200', flagged: false },
    { text: '02:14:19 [warn] 48 failed SSH logins ip=198.51.100.42', flagged: true },
    { text: '02:14:25 [ok] GET /robots.txt 200', flagged: false },
  ],
  reportTitle: 'Threat Report',
  severity: 'High',
  finding:
    'Repeated SSH brute-force attempts detected from 198.51.100.42 on line 3.',
  action: 'Action: Block IP & enforce key-only SSH',
} as const
