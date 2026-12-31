import type { TerminalCommand, TerminalLine } from '../types'

export const whoamiLines: TerminalLine[] = [
  { text: 'Mohammed Taha' },
  { text: 'stack : React, React Native, FastAPI' },
  { text: 'location : Patna, Bihar' },
  { text: 'prev : Founding Developer @ JIME Developers' },
  { text: 'projects : MakerMemo, VibeKit Studio, SecureScope' },
  { text: 'cert : Microsoft Certified: Azure Fundamentals (AZ-900)' },
]

export const terminalCommands: TerminalCommand[] = [
  {
    command: 'help',
    response: [
      'Available commands: help, ls, whoami, open <window>, clear',
      'Windows: welcome, about, experience, stack, resume, contact, terminal, makermemo, vibekit, securescope',
    ],
  },
  {
    command: 'ls',
    response: [
      'welcome.md  MakerMemo/  VibeKit/  SecureScope/  Experience.log  About.md  Stack.json  resume.pdf',
    ],
  },
  {
    command: 'whoami',
    response: ['Mohammed Taha — React, React Native, FastAPI — Patna, Bihar.'],
  },
  {
    command: 'open makermemo',
    response: ['Opening MakerMemo project window...'],
    opens: 'makermemo',
  },
  {
    command: 'open vibekit',
    response: ['Opening VibeKit Studio project window...'],
    opens: 'vibekit',
  },
  {
    command: 'open securescope',
    response: ['Opening SecureScope project window...'],
    opens: 'securescope',
  },
  {
    command: 'open experience',
    response: ['Opening Experience timeline window...'],
    opens: 'experience',
  },
  {
    command: 'open about',
    response: ['Opening About window...'],
    opens: 'about',
  },
  {
    command: 'open stack',
    response: ['Opening Stack window...'],
    opens: 'stack',
  },
  {
    command: 'open resume',
    response: ['Opening resume.pdf window...'],
    opens: 'resume',
  },
  {
    command: 'open contact',
    response: ['Opening Contact window...'],
    opens: 'contact',
  },
  {
    command: 'open terminal',
    response: ['Opening Terminal window...'],
    opens: 'terminal',
  },
  { command: 'open welcome', response: ['Returning home...'], opens: 'welcome' },
  { command: 'clear', response: [] },
]

export const quickCommands = [
  'help',
  'ls',
  'whoami',
  'open makermemo',
  'open experience',
  'open contact',
  'clear',
]

export const commandNotFound = (cmd: string) =>
  `zsh: command not found: ${cmd}. Try "help".`
