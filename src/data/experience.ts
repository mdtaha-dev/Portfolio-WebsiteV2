import type { ExperienceRole } from '../types'

export const experience: ExperienceRole[] = [
  {
    role: 'Founding Developer',
    organization: 'JIME Developers',
    location: 'Remote',
    period: 'Mar 2026 – Sep 2026',
    preview:
      'Built Eegai Jobs (React Native, Expo, Google Maps, Laravel), Tamizha Jobs (bilingual English/Tamil interfaces), and Loan Bazaar (MSG91 OTP & Laravel Sanctum auth).',
    highlights: [
      {
        name: 'Eegai Jobs',
        description:
          'Seekers had no quick way to find nearby openings. Built the Home, Nearby, Saved Jobs, Profile and Job Details screens in React Native (Expo), with Google Maps SDK and a Laravel backend.',
      },
      {
        name: 'Tamizha Jobs',
        description:
          'Implemented bilingual English/Tamil interfaces, navigation and API integrations, making job search accessible to Tamil speakers.',
      },
      {
        name: 'Loan Bazaar',
        description:
          'Applicants needed a secure, low-friction sign-up. Built onboarding and authentication flows with MSG91 OTP verification and Laravel Sanctum token authentication.',
      },
    ],
  },
  {
    role: 'Open Source Contributor',
    organization: 'GirlScript Summer of Code (GSSoC) 2026',
    location: 'Remote',
    period: 'May 2026 – Jul 2026',
    preview:
      'Added three test suites and resolved three issues on CommitPulse; built About page sections on Eventra.',
    highlights: [
      {
        name: 'CommitPulse',
        description:
          'Wrote three automated test suites for untested validation and rate-limiting logic and resolved three issues, making the TypeScript codebase safer to change.',
      },
      {
        name: 'Eventra',
        description:
          'Built the mission, technology stack and team sections of the About page following the existing design system, keeping the UI consistent.',
      },
    ],
  },
  {
    role: 'Programmer Analyst Trainee',
    organization: 'Centre for Entrepreneurship Development',
    location: 'Patna, Bihar',
    period: 'Dec 2023 – Apr 2024',
    preview:
      'Deployed six WordPress client websites and set up a Koha library management system.',
    highlights: [
      {
        name: 'Client Websites',
        description:
          'Translated business requirements into six WordPress websites and deployed them, putting all six clients live.',
      },
      {
        name: 'Koha Library',
        description:
          'Set up the Koha library management system for college-wide cataloguing and day-to-day resource management.',
      },
    ],
  },
]

export const experienceHeader = {
  subtitle: 'Work & Open Source',
  period: '2023 – 2026',
} as const
