import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TrendingUp, Users, BarChart3, FileText, Search, Megaphone } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: TrendingUp,
    title: 'DIGITAL STRATEGY',
    description: 'Comprehensive digital roadmaps that align business objectives with market opportunities, driving sustainable growth.',
    color: '#E52E3A',
    workImage: '/services/strategy-work.jpg',
    results: ['340% ROI Increase', '2.5M Reach', '89% Conversion Lift'],
  },
  {
    icon: Users,
    title: 'SOCIAL MEDIA',
    description: 'Community-driven campaigns that spark conversations, build loyalty, and convert followers into brand advocates.',
    color: '#E52E3A',
    workImage: '/services/social-work.jpg',
    results: ['12M Viral Impressions', '+520% Followers', '4.8% Engagement Rate'],
  },
  {
    icon: BarChart3,
    title: 'PERFORMANCE ANALYTICS',
    description: 'Real-time data dashboards and actionable insights that optimize campaign performance and maximize ROI.',
    color: '#4A80FF',
    workImage: '/services/analytics-work.jpg',
    results: ['98% Data Accuracy', '7.4x ROAS', 'Real-time Tracking'],
  },
  {
    icon: FileText,
    title: 'CONTENT MARKETING',
    description: 'Story-driven content strategies that position your brand as a thought leader and drive organic engagement.',
    color: '#4A80FF',
    workImage: '/services/content-work.jpg',
    results: ['+280% Organic Traffic', '150 Pieces/Month', '95% Content Score'],
  },
  {
    icon: Search,
    title: 'SEO & SEM',
    description: 'Technical optimization and paid search strategies that dominate SERPs and drive qualified traffic.',
    color: '#D98CAB',
    workImage: '/services/seo-work.jpg',
    results: ['#1 Rankings', '+450% Traffic', '45% Lower CPA'],
  },
  {
    icon: Megaphone,
    title: 'BRAND CAMPAIGNS',
    description: 'Integrated campaign management across channels, from concept to execution and performance measurement.',
    color: '#D98CAB',
    workImage: '/services/campaign-work.jpg',
    results: ['156 Campaigns', '$48M Revenue', '8x Acquisition'],
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const imageRef = useRef<HTMLDivElement>(null)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    const animate = () => {
      if (imageRef.current && hoveredIndex !== null) {
        const x = mousePos.current.x + 20
        const y = mousePos.current.y - 150
        imageRef.current.style.transform = `translate(${x}px, ${y}px)`
      }
      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [hoveredIndex])

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.services-title', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })

      gsap.fromTo(cardsRef.current!.querySelectorAll('.service-card'), { y: 80, opacity: 0, rotateX: 15 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-40" style={{ background: '#fafafa' }}>
      {/* Floating hover image - desktop only */}
      <div
        ref={imageRef}
        className={`fixed top-0 left-0 z-50 pointer-events-none transition-opacity duration-300 hidden lg:block ${
          hoveredIndex !== null ? 'lg:opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform', width: '380px' }}
      >
        {hoveredIndex !== null && (
          <div className="bg-white shadow-2xl shadow-black/20 border border-[#030303]/5 overflow-hidden">
            <img src={services[hoveredIndex].workImage} alt="Work" className="w-full h-[220px] object-cover" />
            <div className="p-4">
              <div className="font-bebas text-sm text-[#E52E3A] tracking-wider mb-2">KEY RESULTS</div>
              <div className="flex flex-wrap gap-2">
                {services[hoveredIndex].results.map((r) => (
                  <span key={r} className="font-inter text-[10px] text-white bg-[#E52E3A] px-2 py-1 tracking-wider">{r}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-[4vw] max-w-7xl mx-auto">
        <div className="services-title flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">What I Do</span>
        </div>

        <div className="services-title flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            SERVICES &<br /><span className="text-[#E52E3A]">EXPERTISE</span>
          </h2>
          <p className="font-inter text-[#030303] text-lg md:text-xl max-w-md leading-relaxed">
            A full-stack digital marketing suite designed to accelerate growth and deliver measurable results. Hover to see proof of work.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1000px' }}>
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="service-card group relative bg-white p-8 border border-[#030303]/5 hover:border-[#E52E3A]/40 hover:shadow-xl hover:shadow-[#E52E3A]/10 transition-all duration-500"
                data-cursor="explore"
                style={{ transformStyle: 'preserve-3d' }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="absolute top-4 right-4 font-anton text-[7rem] leading-none opacity-[0.03] text-[#030303] group-hover:opacity-[0.06] transition-opacity">
                  {String(i + 1).padStart(2, '0')}
                </div>

                <div className="service-icon w-16 h-16 flex items-center justify-center mb-6 border-2 border-[#E52E3A]/10 group-hover:border-[#E52E3A] group-hover:bg-[#E52E3A] transition-all duration-500">
                  <Icon size={28} style={{ color: service.color }} className="group-hover:text-white transition-colors duration-500" />
                </div>

                <h3 className="font-bebas text-2xl text-[#030303] tracking-wide mb-3 group-hover:text-[#E52E3A] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="font-inter text-[#030303]/50 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Mini proof preview */}
                <div className="flex items-center gap-2 text-[#E52E3A]/60 group-hover:text-[#E52E3A] transition-colors duration-300">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E52E3A]/20 group-hover:border-[#E52E3A] transition-colors">
                    <img src={service.workImage} alt="" className="w-full h-full object-cover" />
                  </div>
                  <span className="font-inter text-[10px] tracking-widest uppercase font-medium">View Results</span>
                </div>

                <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#E52E3A] group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
