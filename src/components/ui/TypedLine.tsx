import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Reveals terminal output character by character in a short burst (<= 260ms).
 * The full text is always available to screen readers via visually hidden text.
 */
export function TypedLine({
  text,
  className = '',
  duration = 240,
}: {
  text: string
  className?: string
  duration?: number
}) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? text.length : 0)

  useEffect(() => {
    if (reduce) {
      setCount(text.length)
      return
    }
    setCount(0)
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      setCount(Math.ceil(progress * text.length))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [text, reduce, duration])

  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{text.slice(0, count)}</span>
    </p>
  )
}
