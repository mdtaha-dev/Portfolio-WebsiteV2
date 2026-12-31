import { useState, type FormEvent } from 'react'
import {
  commandNotFound,
  quickCommands,
  terminalCommands,
  whoamiLines,
} from '../../data/terminal'
import { ui } from '../../data/ui'
import { windowById, type WindowId } from '../../data/windows'
import { useWindowManager } from '../../hooks/useWindowManager'

interface HistoryEntry {
  command: string
  output: string[]
  isError?: boolean
}

export function TerminalContent() {
  const { openWindow } = useWindowManager()
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [input, setInput] = useState('')

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') {
      setHistory([])
      return
    }

    const match = terminalCommands.find((item) => item.command === cmd)
    if (match?.opens && match.opens in windowById) {
      openWindow(match.opens as WindowId)
    }

    setHistory((current) => [
      ...current,
      {
        command: cmd,
        output: match ? match.response : [commandNotFound(cmd)],
        isError: !match,
      },
    ])
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div className="bg-terminal-bg text-terminal-fg p-lg md:p-xl font-label text-label-md flex flex-col gap-lg min-h-[420px]">
      <div className="flex flex-col gap-xs">
        <p className="text-terminal-success">{ui.terminalUi.prompt} whoami</p>
        {whoamiLines.map((line) => (
          <p key={line.text} className="text-terminal-fg">
            {line.text}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-md" aria-live="polite">
        {history.map((entry, index) => (
          <div key={`${entry.command}-${index}`} className="flex flex-col gap-xs">
            <p>
              <span className="text-terminal-success">{ui.terminalUi.prompt}</span>{' '}
              <span>{entry.command}</span>
            </p>
            {entry.output.map((line) => (
              <p
                key={line}
                className={entry.isError ? 'text-secondary' : 'text-terminal-fg'}
              >
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-sm border-t-2 border-outline-variant pt-md">
        <label htmlFor="terminal-input" className="text-terminal-success shrink-0">
          {ui.terminalUi.prompt}
        </label>
        <input
          id="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={ui.terminalUi.inputPlaceholder}
          autoComplete="off"
          spellCheck={false}
          className="flex-1 min-w-0 bg-transparent text-terminal-fg placeholder:text-on-surface-variant focus:outline-none font-label text-label-md"
        />
      </form>

      <div className="flex flex-col gap-sm border-t-2 border-outline-variant pt-md">
        <span className="font-label text-label-sm text-terminal-success uppercase">
          {ui.terminalUi.quickCommands}
        </span>
        <div className="flex flex-wrap gap-sm">
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="min-h-11 px-md py-xs rounded-md border-2 border-outline-variant bg-terminal-bg text-terminal-fg font-label text-label-sm hover:border-terminal-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-success"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
