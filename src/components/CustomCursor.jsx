import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .filter-btn, .skill-pill, .surface-card'
const TEXT_INPUT_SELECTOR = 'input, textarea, select'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)

  const target = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const glowPos = useRef({ x: -100, y: -100 })
  const rafId = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }

    updateEnabled()
    finePointer.addEventListener('change', updateEnabled)
    reducedMotion.addEventListener('change', updateEnabled)

    return () => {
      finePointer.removeEventListener('change', updateEnabled)
      reducedMotion.removeEventListener('change', updateEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor')
      return undefined
    }

    document.body.classList.add('has-custom-cursor')

    const handleMouseMove = (event) => {
      const { clientX, clientY } = event
      target.current = { x: clientX, y: clientY }
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      }

      const targetEl = event.target instanceof Element ? event.target : null
      const overTextInput = Boolean(targetEl?.closest(TEXT_INPUT_SELECTOR))
      const overInteractive =
        !overTextInput && Boolean(targetEl?.closest(INTERACTIVE_SELECTOR))

      setHovering(overInteractive)
      document.body.classList.toggle('cursor-native-text', overTextInput)
    }

    const handleMouseDown = () => setPressed(true)
    const handleMouseUp = () => setPressed(false)
    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    const animate = () => {
      ringPos.current.x += (target.current.x - ringPos.current.x) * 0.2
      ringPos.current.y += (target.current.y - ringPos.current.y) * 0.2

      glowPos.current.x += (target.current.x - glowPos.current.x) * 0.1
      glowPos.current.y += (target.current.y - glowPos.current.y) * 0.1

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0)`
      }

      rafId.current = window.requestAnimationFrame(animate)
    }

    rafId.current = window.requestAnimationFrame(animate)

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      if (rafId.current) {
        window.cancelAnimationFrame(rafId.current)
      }
      document.body.classList.remove('has-custom-cursor', 'cursor-native-text')
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  const stateClass = [
    visible ? 'is-visible' : '',
    hovering ? 'is-hovering' : '',
    pressed ? 'is-pressed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={glowRef} className={`custom-cursor-glow ${stateClass}`} />
      <div ref={ringRef} className={`custom-cursor-ring ${stateClass}`} />
      <div ref={dotRef} className={`custom-cursor-dot ${stateClass}`} />
    </div>
  )
}
