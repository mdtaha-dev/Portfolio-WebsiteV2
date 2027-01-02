import type { TerminalCopy, TerminalLine } from '../types'

// Static command copy. Window lists and runtime status are derived from the
// window registry and the live window manager, never hardcoded here.
export const terminalCopy: TerminalCopy = {
  help: [
    'Commands: help, ls, whoami, pwd, date, status, open <window>, focus <window>, minimize [window], close [window], clear',
    'Shortcut: Ctrl K (⌘ K on Mac) opens and focuses the terminal from anywhere.',
  ],
  lsHint: 'Each name below is a window you can open with "open <name>".',
  whoami: [
    'Mohammed Taha',
    'stack : React, React Native, FastAPI',
    'location : Patna, Bihar',
    'prev : Founding Developer @ JIME Developers',
    'projects : MakerMemo, VibeKit Studio, SecureScope',
    'cert : Microsoft Certified: Azure Fundamentals (AZ-900)',
  ],
  pwd: '~/taha',
  openUsage: 'Usage: open <window> (try "help" for the window list)',
  closeUsage: 'Usage: close [window] — closes the focused window if no name is given',
  minimizeUsage: 'Usage: minimize [window] — minimizes the focused window if no name is given',
  focusUsage: 'Usage: focus <window> — brings a window to the front',
  statusEmpty: 'No windows are open. Try "open welcome".',
  statusLine: (label, minimized, active) =>
    `${label}${active ? ' [focused]' : ''}${minimized ? ' [minimized]' : ''}`,
  notFound: (cmd) => `zsh: command not found: ${cmd}. Try "help".`,
  unknownWindow: (name) => `zsh: no such window: ${name}. Try "help".`,
  closed: (label) => `Closed ${label}`,
  minimized: (label) => `Minimized ${label}`,
  opened: (label) => `Opened ${label}`,
}

export const whoamiLines: TerminalLine[] = terminalCopy.whoami.map((text) => ({
  text,
}))

export const quickCommands = [
  'help',
  'ls',
  'whoami',
  'status',
  'open projects',
  'open makermemo',
  'open experience',
  'close',
  'clear',
]
