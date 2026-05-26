import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 12, suffix: '+', label: 'Years Experience' },
  { value: 150, suffix: '+', label: 'Campaigns Led' },
  { value: 300, suffix: '%', label: 'Avg. ROI Growth' },
]

function AnimatedNumber({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2500
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      start = Math.round(eased * value)
      setCount(start)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, value])

  return (
    <span className="font-anton text-[clamp(3.5rem,10vw,7rem)] leading-none text-[#E52E3A] tracking-tighter">
      {count}{suffix}
    </span>
  )
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsInView, setStatsInView] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(imageRef.current, { y: 100, opacity: 0, scale: 0.9 }, {
          y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        })
      }

      if (textRef.current) {
        gsap.fromTo(textRef.current.querySelectorAll('.about-text-item'), { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        })
      }

      // Animated stats trigger
      if (statsRef.current) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 80%',
          onEnter: () => setStatsInView(true),
        })
        gsap.fromTo(statsRef.current.querySelectorAll('.stat-item'), { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative w-full min-h-screen py-24 md:py-40 overflow-hidden" style={{ background: '#ffffff' }}>

      <div className="relative z-10 px-[4vw] max-w-7xl mx-auto">
        <div className="about-text-item flex items-center gap-4 mb-16">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">About Me</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={imageRef} className="relative" data-cursor="view">
            <div className="relative overflow-hidden border-[6px] border-white shadow-2xl shadow-black/10">
              <img src="/images/Mehala mam.png" alt="Mehala Kumar" className="w-full h-auto object-cover" style={{ maxHeight: '70vh' }} />
              <div className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-[#E52E3A] via-[#4A80FF] to-[#D98CAB]" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 border-r-[6px] border-b-[6px] border-[#E52E3A] -z-10 hidden sm:block" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border-l-[6px] border-t-[6px] border-[#E52E3A] -z-10 hidden sm:block" />
            <div className="absolute -top-16 -left-12 font-anton text-[8rem] md:text-[16rem] leading-none text-[#E52E3A] opacity-[0.04] z-[-1] hidden sm:block">02</div>
          </div>

          <div ref={textRef}>
            {/* BIGGER BOLDER TITLE */}
            <h2 className="about-text-item font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase mb-10">
              BRANDS<br /><span className="text-[#E52E3A]">THAT MOVE</span>
            </h2>

            <p className="about-text-item font-inter text-[#030303]/70 text-lg leading-relaxed mb-6">
              I'm Mehala Kumar, a digital marketing strategist and agency CEO with over 12 years of experience transforming brands into market leaders. My approach combines data-driven insights with creative storytelling to deliver campaigns that don't just reach audiences — they move them.
            </p>
            <p className="about-text-item font-inter text-[#030303]/50 text-base leading-relaxed mb-12">
              From Fortune 500 companies to ambitious startups, I've helped businesses across industries achieve exponential growth through strategic digital marketing.
            </p>
          </div>
        </div>

        {/* ANIMATED STATS ON SCROLL */}
        <div ref={statsRef} className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-item group text-center md:text-left p-8 bg-[#fafafa] border border-[#030303]/5 hover:border-[#E52E3A]/30 transition-all duration-500">
              <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={statsInView} />
              <div className="font-inter text-[#030303]/40 text-[11px] tracking-[0.2em] uppercase mt-4 group-hover:text-[#E52E3A] transition-colors duration-300">
                {stat.label}
              </div>
              <div className="w-12 h-[2px] bg-[#E52E3A] mt-4 mx-auto md:mx-0 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        <div className="mt-24 about-text-item relative overflow-hidden" data-cursor="explore">
          <img src="/images/ara-discoveries-private-limited.jpg" alt="Agency Office" className="w-full h-[300px] md:h-[450px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="font-inter text-[#030303] text-xs tracking-widest uppercase bg-white/95 backdrop-blur-sm px-5 py-3 border-l-4 border-[#E52E3A] font-medium">
              Where Strategy Meets Creativity
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
