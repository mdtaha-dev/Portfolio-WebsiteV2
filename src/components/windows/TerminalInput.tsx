import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ui } from '../../data/ui'

/**
 * Terminal command input. The native input handles all typing, selection,
 * paste, IME and mobile input; a non-interactive mirror span only positions a
 * green block cursor at the caret. Touch/coarse-pointer devices keep the native
 * caret (coloured accent green) so the mobile keyboard experience is unchanged.
 */
export function TerminalInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const mirrorRef = useRef<HTMLSpanElement>(null)
  const frameRef = useRef(0)
  const [focused, setFocused] = useState(false)
  const [blockCursor, setBlockCursor] = useState(false)
  const [cursor, setCursor] = useState<{ x: number; width: number } | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setBlockCursor(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const measure = useCallback(() => {
    const input = inputRef.current
    const mirror = mirrorRef.current
    if (!input || !mirror) return
    const style = window.getComputedStyle(input)
    mirror.style.fontFamily = style.fontFamily
    mirror.style.fontSize = style.fontSize
    mirror.style.fontWeight = style.fontWeight
    mirror.style.fontStyle = style.fontStyle
    mirror.style.letterSpacing = style.letterSpacing
    mirror.style.tabSize = style.tabSize

    const start = input.selectionStart
    const end = input.selectionEnd
    if (start === null || end === null || start !== end) {
      setCursor(null)
      return
    }
    mirror.textContent = input.value.slice(0, start)
    const prefixWidth = mirror.getBoundingClientRect().width
    mirror.textContent = input.value.slice(start, start + 1) || ' '
    const charWidth = Math.max(mirror.getBoundingClientRect().width, 8)
    setCursor({ x: Math.max(0, prefixWidth - input.scrollLeft), width: charWidth })
  }, [])

  useLayoutEffect(() => {
    if (focused) measure()
  }, [value, focused, measure])

  useEffect(() => {
    if (!focused) return
    document.addEventListener('selectionchange', measure)
    window.addEventListener('resize', measure)
    return () => {
      document.removeEventListener('selectionchange', measure)
      window.removeEventListener('resize', measure)
    }
  }, [focused, measure])

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  return (
    <div className="relative flex-1 min-w-0 overflow-hidden">
      {blockCursor && focused && cursor && (
        <span
          aria-hidden="true"
          className="terminal-cursor pointer-events-none absolute inset-y-0 z-0 border border-terminal-success bg-terminal-success/40"
          style={{ left: cursor.x, width: cursor.width }}
        />
      )}

      <span
        ref={mirrorRef}
        aria-hidden="true"
        className="invisible pointer-events-none absolute top-0 -left-[9999px] whitespace-pre"
      />

      <input
        ref={inputRef}
        id="terminal-input"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={() => {
          cancelAnimationFrame(frameRef.current)
          frameRef.current = requestAnimationFrame(measure)
        }}
        onSelect={measure}
        onScroll={measure}
        onClick={measure}
        onKeyUp={measure}
        onCompositionEnd={measure}
        onFocus={() => {
          setFocused(true)
          measure()
        }}
        onBlur={() => {
          setFocused(false)
          setCursor(null)
        }}
        placeholder={ui.terminalUi.inputPlaceholder}
        autoComplete="off"
        spellCheck={false}
        className={`relative z-10 w-full min-w-0 border-0 bg-transparent font-label text-label-md text-terminal-fg placeholder:text-on-surface-variant outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus:ring-transparent focus-visible:ring-0 focus-visible:ring-transparent ${
          blockCursor ? 'caret-transparent' : 'caret-terminal-success'
        }`}
      />
    </div>
  )
}
