import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const metrics = [
  { label: 'Total Campaigns', value: 156, suffix: '+', color: '#E52E3A', description: 'Successfully executed campaigns' },
  { label: 'Revenue Generated', value: 48, suffix: 'M+', color: '#4A80FF', description: 'Trackable client revenue' },
  { label: 'Avg. ROAS', value: 7, suffix: '.4x', color: '#D98CAB', description: 'Return on ad spend' },
  { label: 'Brands Transformed', value: 89, suffix: '+', color: '#E52E3A', description: 'Market leaders created' },
]

const testimonials = [
  { quote: "Mehala doesn't just run campaigns — she architects movements. Our brand engagement tripled within 90 days.", author: 'Rajiv Mehta', role: 'CEO, Luxe Fashion House' },
  { quote: "The strategic precision and creative brilliance Mehala brings is unmatched. She transformed our entire digital presence.", author: 'Priya Sharma', role: 'CMO, TechFlow Inc.' },
  { quote: "Working with Mehala was a masterclass in digital marketing. Every metric that mattered went up — dramatically.", author: 'Amit Patel', role: 'Founder, Nexus Media' },
]

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / 2000, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, value])
  return <span className="font-anton text-[clamp(3.5rem,9vw,6rem)] leading-none text-[#E52E3A]">{count}{suffix}</span>
}

export default function Analytics() {
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: sectionRef.current, start: 'top 60%', onEnter: () => setInView(true) })
      gsap.fromTo('.analytics-title', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.metric-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.metrics-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.testimonial-card', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.testimonials-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const c = canvas.getContext('2d')
    if (!c) return
    let w = canvas.width = canvas.offsetWidth
    let h = canvas.height = canvas.offsetHeight
    const cols = 20, rows = 15, cellW = w / cols, cellH = h / rows
    let mouseX = w / 2, mouseY = h / 2
    const handleMouseMove = (e: MouseEvent) => { const rect = canvas.getBoundingClientRect(); mouseX = e.clientX - rect.left; mouseY = e.clientY - rect.top }
    canvas.addEventListener('mousemove', handleMouseMove, { passive: true })
    let animId: number
    const animate = () => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h)
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const x = i * cellW + cellW / 2, y = j * cellH + cellH / 2
        const dist = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2)
        const force = Math.max(0, 1 - dist / 200)
        const size = Math.max(1, cellW * 0.3 * force)
        c.fillStyle = `hsla(355, 80%, ${90 + force * 10}%, ${0.15 + force * 0.5})`
        c.fillRect(x - size / 2, y - size / 2, size, size)
      }
      animId = requestAnimationFrame(animate)
    }
    animate()
    const handleResize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight }
    window.addEventListener('resize', handleResize)
    return () => { cancelAnimationFrame(animId); canvas.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('resize', handleResize) }
  }, [])

  return (
    <section ref={sectionRef} id="analytics" className="relative w-full py-24 md:py-40" style={{ background: '#ffffff' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40 pointer-events-auto" />
      <div className="relative z-10 px-[4vw] max-w-7xl mx-auto">
        <div className="analytics-title flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">By The Numbers</span>
        </div>

        <div className="analytics-title flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            DEEP<br /><span className="text-[#E52E3A]">ANALYTICS</span>
          </h2>
          <p className="font-inter text-[#030303]/50 text-base max-w-md leading-relaxed">
            Data doesn't lie. Real numbers behind real campaigns delivering real results.
          </p>
        </div>

        <div className="metrics-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-24">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card group p-6 bg-[#fafafa] border border-[#030303]/5 hover:border-[#E52E3A]/20 transition-all duration-500" data-cursor="focus">
              <AnimatedCounter value={metric.value} suffix={metric.suffix} inView={inView} />
              <h3 className="font-bebas text-lg text-[#030303] tracking-wider mt-4 group-hover:text-[#E52E3A] transition-colors duration-300">{metric.label}</h3>
              <p className="font-inter text-[#030303]/40 text-xs leading-relaxed mt-1">{metric.description}</p>
              <div className="w-8 h-[2px] mt-4 transition-all duration-500 group-hover:w-full" style={{ backgroundColor: metric.color }} />
            </div>
          ))}
        </div>

        <div className="analytics-title mb-16 relative overflow-hidden" data-cursor="explore">
          <img src="/images/seo.jpg" alt="SEO" className="w-full h-[250px] md:h-[350px] object-contain bg-white" />
        </div>

        <div className="analytics-title flex items-center gap-4 mb-8">
          <div className="w-16 h-[2px] bg-[#4A80FF]" />
          <span className="font-inter text-[#4A80FF] text-[11px] tracking-[0.3em] uppercase font-medium">Client Voices</span>
        </div>

        <h3 className="analytics-title font-anton text-[clamp(2rem,5vw,4rem)] leading-[0.9] text-[#030303] uppercase mb-14">
          WHAT THEY <span className="text-[#4A80FF]">SAY</span>
        </h3>

        <div className="testimonials-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card p-8 bg-[#fafafa] border border-[#030303]/5 hover:border-[#4A80FF]/30 hover:bg-white transition-all duration-500 group" data-cursor="view">
              <div className="font-anton text-[7rem] leading-none text-[#E52E3A]/10 group-hover:text-[#4A80FF]/10 transition-colors duration-500 -mb-8">"</div>
              <p className="font-inter text-[#030303]/60 text-sm leading-relaxed italic mb-6">{t.quote}</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E52E3A] to-[#4A80FF] flex items-center justify-center">
                  <span className="font-inter text-white text-sm font-bold">{t.author.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <div className="font-inter text-[#030303] text-sm font-semibold">{t.author}</div>
                  <div className="font-inter text-[#030303]/30 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="testimonial-card group overflow-hidden border border-[#030303]/5" data-cursor="explore">
            <img src="/images/analytics1.jpg" alt="Analytics" className="w-full h-[200px] sm:h-[300px] object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="testimonial-card group overflow-hidden border border-[#030303]/5" data-cursor="explore">
            <img src="/images/analytics2.jpg" alt="Metrics" className="w-full h-[200px] sm:h-[300px] object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>

        <div className="mt-4 sm:mt-6 testimonial-card group overflow-hidden border border-[#030303]/5" data-cursor="explore">
          <img src="/images/social-campaign.jpg" alt="Social" className="w-full h-[200px] sm:h-[300px] object-cover group-hover:scale-105 transition-transform duration-700" />
        </div>
      </div>
    </section>
  )
}
