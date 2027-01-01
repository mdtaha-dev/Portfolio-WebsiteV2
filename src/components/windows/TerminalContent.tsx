import { useRef, useState, type FormEvent, type MouseEvent, type PointerEvent } from 'react'
import { TerminalInput } from './TerminalInput'
import { quickCommands, terminalCopy } from '../../data/terminal'
import { ui } from '../../data/ui'
import { allWindows, windowById, type WindowId } from '../../data/windows'
import { useISTClock } from '../../hooks/useISTClock'
import { useWindowManager } from '../../hooks/useWindowManager'
import { playSound } from '../../lib/sound'
import { TypedLine } from '../ui/TypedLine'

interface HistoryEntry {
  command: string
  output: string[]
  isError?: boolean
}

function resolveWindow(raw: string): WindowId | null {
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/\.(md|log|json|pdf)$/, '')
      .replace(/\/+$/, '')
  const query = normalize(raw.trim())
  if (!query) return null
  return (
    allWindows.find(
      (item) =>
        normalize(item.id) === query ||
        normalize(item.label) === query ||
        normalize(item.title) === query ||
        normalize(item.path.split('/').pop() ?? '') === query,
    )?.id ?? null
  )
}

export function TerminalContent() {
  const {
    activeWindow,
    openWindows,
    minimizedWindows,
    openWindow,
    focusWindow,
    minimizeWindow,
    closeWindow,
  } = useWindowManager()
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [input, setInput] = useState('')
  const clock = useISTClock(false)
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null)

  const onBodyPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = { x: event.clientX, y: event.clientY }
  }

  const onBodyClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target
    if (
      event.defaultPrevented ||
      (target instanceof Element &&
        target.closest('button, a[href], input, textarea, select, label'))
    ) {
      return
    }
    const down = pointerDownRef.current
    pointerDownRef.current = null
    // A drag means the visitor is selecting text to copy, not focusing the input.
    if (down && Math.hypot(event.clientX - down.x, event.clientY - down.y) > 4) return
    const selection = window.getSelection()
    if (selection && !selection.isCollapsed && selection.toString().length > 0) return
    document.getElementById('terminal-input')?.focus({ preventScroll: true })
  }

  const runCommand = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/)
    const target = args.join(' ')

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    let output: string[]
    let isError = false

    switch (cmd) {
      case 'help':
        output = [
          ...terminalCopy.help,
          `Windows: ${allWindows.map((item) => item.id).join(', ')}`,
        ]
        break
      case 'ls':
        output = [
          terminalCopy.lsHint,
          allWindows.map((item) => item.label).join('  '),
        ]
        break
      case 'whoami':
        output = [...terminalCopy.whoami]
        break
      case 'pwd':
        output = [terminalCopy.pwd]
        break
      case 'date':
        output = [clock]
        break
      case 'status':
        output = openWindows.length
          ? openWindows.map((id) =>
              terminalCopy.statusLine(
                windowById[id].label,
                minimizedWindows.includes(id),
                activeWindow === id,
              ),
            )
          : [terminalCopy.statusEmpty]
        break
      case 'open':
      case 'focus': {
        const id = resolveWindow(target)
        if (!id) {
          output = [terminalCopy.unknownWindow(target || cmd)]
          isError = true
          break
        }
        if (cmd === 'open') openWindow(id)
        else focusWindow(id)
        output = [terminalCopy.opened(windowById[id].label)]
        break
      }
      case 'minimize':
      case 'min': {
        const id = target ? resolveWindow(target) : activeWindow
        if (!id || !openWindows.includes(id)) {
          output = [target ? terminalCopy.unknownWindow(target) : terminalCopy.minimizeUsage]
          isError = Boolean(target)
          break
        }
        minimizeWindow(id)
        output = [terminalCopy.minimized(windowById[id].label)]
        break
      }
      case 'close': {
        const id = target ? resolveWindow(target) : activeWindow
        if (!id || !openWindows.includes(id)) {
          output = [target ? terminalCopy.unknownWindow(target) : terminalCopy.closeUsage]
          isError = Boolean(target)
          break
        }
        closeWindow(id)
        output = [terminalCopy.closed(windowById[id].label)]
        break
      }
      default:
        output = [terminalCopy.notFound(cmd)]
        isError = true
    }

    if (isError) playSound('error')
    setHistory((current) => [...current, { command: trimmed, output, isError }])
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div
      onPointerDown={onBodyPointerDown}
      onClick={onBodyClick}
      className="bg-terminal-bg text-terminal-fg p-lg md:p-xl font-label text-label-md flex flex-col gap-lg min-h-[max(420px,100%)]"
    >
      <div className="flex flex-col gap-xs">
        <p className="text-terminal-success">{ui.terminalUi.prompt} whoami</p>
        {terminalCopy.whoami.map((line) => (
          <TypedLine key={line} text={line} className="text-terminal-fg" />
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
              <TypedLine
                key={line}
                text={line}
                className={entry.isError ? 'text-secondary' : 'text-terminal-fg'}
              />
            ))}
          </div>
        ))}
      </div>

      <form
        onSubmit={onSubmit}
        className="flex items-center gap-sm border-t-2 border-outline-variant pt-md"
      >
        <label htmlFor="terminal-input" className="text-terminal-success shrink-0">
          {ui.terminalUi.prompt}
        </label>
        <TerminalInput
          value={input}
          onChange={(next) => {
            setInput(next)
            playSound('type')
          }}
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
