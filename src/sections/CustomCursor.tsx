import { useEffect, useRef, useState } from 'react'
import { Eye, MousePointer2, Hand, Mail, ArrowUpRight, Sparkles, Zap, Target } from 'lucide-react'

type CursorType = 'default' | 'view' | 'drag' | 'email' | 'link' | 'explore' | 'action' | 'focus'

const cursorConfig: Record<CursorType, { icon: typeof Eye; color: string; bg: string; size: number }> = {
  default: { icon: MousePointer2, color: '#030303', bg: 'transparent', size: 12 },
  view: { icon: Eye, color: '#E52E3A', bg: '#E52E3A', size: 48 },
  drag: { icon: Hand, color: '#4A80FF', bg: '#4A80FF', size: 48 },
  email: { icon: Mail, color: '#E52E3A', bg: '#E52E3A', size: 48 },
  link: { icon: ArrowUpRight, color: '#D98CAB', bg: '#D98CAB', size: 44 },
  explore: { icon: Sparkles, color: '#4A80FF', bg: '#4A80FF', size: 48 },
  action: { icon: Zap, color: '#E52E3A', bg: '#E52E3A', size: 48 },
  focus: { icon: Target, color: '#030303', bg: '#030303', size: 48 },
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)
  const [cursorType, setCursorType] = useState<CursorType>('default')
  const mousePos = useRef({ x: 0, y: 0 })
  const dotPos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (isTouchDevice) return

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hoverEl = target.closest('[data-cursor]')
      if (hoverEl) {
        const type = (hoverEl.getAttribute('data-cursor') as CursorType) || 'default'
        setCursorType(type)
      }
    }

    const handleMouseLeave = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const hoverEl = target.closest('[data-cursor]')
      if (hoverEl) {
        setCursorType('default')
      }
    }

    const animate = () => {
      // Normal speed - 0.15 lerp factor
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.15
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.15
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 5}px, ${dotPos.current.y - 5}px)`
      }
      if (ringRef.current) {
        const config = cursorConfig[cursorType]
        const halfSize = config.size / 2
        ringRef.current.style.transform = `translate(${ringPos.current.x - halfSize}px, ${ringPos.current.y - halfSize}px)`
      }
      if (iconRef.current) {
        const config = cursorConfig[cursorType]
        const halfSize = config.size / 2
        iconRef.current.style.transform = `translate(${ringPos.current.x - halfSize}px, ${ringPos.current.y - halfSize}px)`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseEnter)
    document.addEventListener('mouseout', handleMouseLeave)
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseEnter)
      document.removeEventListener('mouseout', handleMouseLeave)
      cancelAnimationFrame(rafId.current)
    }
  }, [cursorType])

  const isTouchDevice = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  if (isTouchDevice) return null

  const config = cursorConfig[cursorType]
  const IconComponent = config.icon
  const isActive = cursorType !== 'default'

  return (
    <>
      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[10px] h-[10px] rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          willChange: 'transform',
          backgroundColor: isActive ? config.color : '#030303',
          transition: 'background-color 0.3s ease',
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center transition-all duration-300 ${
          isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          willChange: 'transform',
          width: config.size,
          height: config.size,
          border: `2px solid ${config.color}`,
          backgroundColor: `${config.bg}15`,
        }}
      />

      {/* Icon */}
      <div
        ref={iconRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center transition-all duration-300 ${
          isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          willChange: 'transform',
          width: config.size,
          height: config.size,
        }}
      >
        {isActive && <IconComponent size={config.size * 0.4} color={config.color} />}
      </div>
    </>
  )
}
