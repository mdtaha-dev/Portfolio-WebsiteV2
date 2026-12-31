// Facts transcribed from resume.tex. No phone number is published anywhere.
export const profile = {
  name: 'Mohammed Taha',
  role: 'React · React Native · FastAPI',
  location: 'Patna, Bihar',
  shortLocation: 'Patna, Bihar',
  email: 'mohammedtaha.hashmi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohammedtahaa/',
  linkedinLabel: 'linkedin.com/in/mohammedtahaa',
  github: 'https://github.com/mdtaha-dev',
  githubLabel: 'github.com/mdtaha-dev',
  resumePdf: '/Mohammed_Taha_Resume.pdf',
  resumeDocument: '1 page · A4',
  summary:
    'Works with React, React Native and FastAPI. Previously Founding Developer at JIME Developers and Coding Enthusiast Lead at GDG on Campus, IIBM Patna.',
  // Availability is intentionally unset: resume.tex makes no availability claim.
  availability: null as string | null,
} as const

export const hero = {
  eyebrow: 'React · React Native · FastAPI',
  headlineLead: 'I build web and mobile products and',
  headlineHighlight: 'ship them',
  headlineTail: 'live.',
  body: 'React, React Native and FastAPI developer. Previously Founding Developer at JIME Developers.',
} as const

export const stats = [
  { value: '3', label: 'live projects' },
  { value: '100+', label: 'backend tests on MakerMemo' },
  { value: '400+', label: 'Google Cloud labs' },
  { value: '200+', label: 'students helped' },
] as const

export const deployWidget = {
  title: 'zsh — makermemo',
  status: 'live',
  lines: [
    { text: '$ deploy makermemo --prod', tone: 'default' },
    { text: '[build] ok (react + fastapi)', tone: 'success' },
    { text: '[tests] ok (100+ passed)', tone: 'success' },
    { text: '[status] live at makermemo.onrender.com', tone: 'accent' },
  ],
} as const

export const stickyNote = {
  label: 'note.txt',
  title: 'Microsoft Certified: Azure Fundamentals',
  code: 'AZ-900',
  date: 'Sep 2026',
  status: 'Verified',
  url: 'https://learn.microsoft.com/api/credentials/share/en-us/MohammedTaha-6562/8FEF4EE0D4E88718?sharingId=7783BA938B37D1C1',
} as const
