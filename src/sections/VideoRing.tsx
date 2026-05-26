import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const videos = [
  { src: '/videos/ring1.mp4', label: 'FASHION' },
  { src: '/videos/ring1.mp4', label: 'ARCHITECTURE' },
  { src: '/videos/ring4.mp4', label: 'LIFESTYLE' },
  { src: '/videos/ring4.mp4', label: 'INNOVATION' },
]

export default function VideoRing() {
  const sectionRef = useRef<HTMLElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const rotation = useRef(0)
  const targetRotation = useRef(0)
  const velocity = useRef(0)
  const rafId = useRef(0)

  useEffect(() => {
    if (!ringRef.current) return
    const animate = () => {
      if (!isDragging.current) targetRotation.current += 0.15
      targetRotation.current += velocity.current
      velocity.current *= 0.95
      rotation.current += (targetRotation.current - rotation.current) * 0.08
      if (ringRef.current) ringRef.current.style.transform = `rotateY(${rotation.current}deg)`
      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    ScrollTrigger.create({
      trigger: sectionRef.current, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { if (!isDragging.current) velocity.current += self.getVelocity() * 0.0001 }
    })

    gsap.fromTo('.video-section-title', { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
    })

    return () => { cancelAnimationFrame(rafId.current) }
  }, [])

  const handlePointerDown = (e: React.PointerEvent) => { isDragging.current = true; startX.current = e.clientX; (e.target as HTMLElement).setPointerCapture(e.pointerId) }
  const handlePointerMove = (e: React.PointerEvent) => { if (!isDragging.current) return; const delta = e.clientX - startX.current; velocity.current = delta * 0.1; startX.current = e.clientX }
  const handlePointerUp = () => { isDragging.current = false }

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-40 overflow-hidden" style={{ background: '#030303' }}>
      <div className="px-[4vw] max-w-7xl mx-auto mb-20">
        <div className="video-section-title flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">Visual Archive</span>
        </div>
        <div className="video-section-title flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-white uppercase tracking-tighter">
            KINETIC<br /><span className="text-[#E52E3A]">ARCHIVE</span>
          </h2>
          <p className="font-inter text-white/40 text-base max-w-md leading-relaxed">
            A rotating gallery of campaigns in motion. Drag to explore the visual language of brands transformed.
          </p>
        </div>
      </div>

      <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex items-center justify-center" style={{ perspective: '1200px' }}
        onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} data-cursor="drag">
        <div ref={ringRef} className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateY(0deg)' }}>
          {videos.map((video, i) => {
            const angle = (360 / videos.length) * i
            return (
              <div key={i} className="absolute top-1/2 left-1/2 w-[160px] sm:w-[200px] md:w-[280px]"
                style={{ transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--ring-radius, 400px))`, transformStyle: 'preserve-3d' }}>
                <div className="relative overflow-hidden group">
                  <video src={video.src} autoPlay loop muted playsInline className="w-full h-[250px] sm:h-[350px] md:h-[450px] object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#030303] to-transparent">
                    <span className="font-bebas text-white text-xl tracking-[0.2em]">{video.label}</span>
                  </div>
                  <div className="absolute inset-0 bg-[#E52E3A]/0 group-hover:bg-[#E52E3A]/10 transition-all duration-500" />
                </div>
              </div>
            )
          })}
        </div>
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#030303] via-transparent to-[#030303]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#030303] via-transparent to-[#030303] opacity-50" />
      </div>

      <div className="text-center mt-10">
        <span className="font-inter text-white/20 text-[10px] tracking-[0.3em] uppercase">Drag to explore</span>
      </div>

      <div className="mt-20 overflow-hidden border-y border-white/5 py-8">
        <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
          {['STRATEGY', 'GROWTH', 'ANALYTICS', 'VIRALITY', 'ALCHEMY', 'DATA', 'INSIGHTS', 'BRANDS'].map((word) => (
            <span key={word} className="font-anton text-white/10 text-[3rem] sm:text-[5rem] md:text-[7rem] uppercase">{word}<span className="mx-4 sm:mx-10 text-[#E52E3A]">/</span></span>
          ))}
          {['STRATEGY', 'GROWTH', 'ANALYTICS', 'VIRALITY', 'ALCHEMY', 'DATA', 'INSIGHTS', 'BRANDS'].map((word) => (
            <span key={`dup-${word}`} className="font-anton text-white/10 text-[3rem] sm:text-[5rem] md:text-[7rem] uppercase">{word}<span className="mx-4 sm:mx-10 text-[#E52E3A]">/</span></span>
          ))}
        </div>
      </div>
    </section>
  )
}
