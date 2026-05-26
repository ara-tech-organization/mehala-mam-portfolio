import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TrendingUp, Users, Globe, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Client {
  name: string
  logo: string
  industry: string
  metric: string
  metricLabel: string
  description: string
  year: string
}

const clients: Client[] = [
  { name: 'LUXE FASHION', logo: '/logos/luxe.png', industry: 'Luxury Fashion', metric: '+340%', metricLabel: 'Engagement', description: 'Complete digital transformation with influencer-led campaigns', year: '2019' },
  { name: 'TECHFLOW', logo: '/logos/techflow.png', industry: 'SaaS / Tech', metric: '8x', metricLabel: 'Acquisition', description: 'Growth marketing that scaled from 10K to 500K users', year: '2021' },
  { name: 'RED BULL', logo: '/logos/redbull.png', industry: 'Beverages', metric: '12M+', metricLabel: 'Viral Reach', description: 'Multi-platform viral campaign with extreme sports content', year: '2023' },
  { name: 'NEXUS MEDIA', logo: '/logos/nexus.png', industry: 'Media / Entertainment', metric: '+520%', metricLabel: 'Followers', description: 'Community-first strategy building cult brand following', year: '2022' },
  { name: 'URBAN EATS', logo: '/logos/urbaneats.png', industry: 'Food Tech', metric: '+180%', metricLabel: 'App Downloads', description: 'Localized digital strategy for food delivery expansion', year: '2020' },
  { name: 'SKYTECH', logo: '/logos/skytech.png', industry: 'Aerospace', metric: '+290%', metricLabel: 'Lead Gen', description: 'B2B digital strategy for enterprise tech solutions', year: '2024' },
  { name: 'GOLDEN GLOBE', logo: '/logos/goldenglobe.png', industry: 'Luxury Goods', metric: '+410%', metricLabel: 'Online Sales', description: 'E-commerce overhaul with personalization engine', year: '2021' },
  { name: 'PUREWELL', logo: '/logos/purewell.png', industry: 'Wellness', metric: '+220%', metricLabel: 'Brand Awareness', description: 'Holistic digital presence for wellness brand launch', year: '2023' },
  { name: 'VELOCITY', logo: '/logos/velocity.png', industry: 'Sports / Fitness', metric: '+380%', metricLabel: 'Memberships', description: 'Performance marketing for boutique fitness chain', year: '2022' },
  { name: 'MERIDIAN', logo: '/logos/meridian.png', industry: 'Real Estate', metric: '+160%', metricLabel: 'Inquiries', description: 'Digital-first property marketing strategy', year: '2020' },
  { name: 'NOVA LABS', logo: '/logos/novalabs.png', industry: 'AI / Research', metric: '+450%', metricLabel: 'Demo Requests', description: 'Technical content marketing for AI platform', year: '2024' },
  { name: 'APEX GROUP', logo: '/logos/apex.png', industry: 'Finance', metric: '+310%', metricLabel: 'Investor Leads', description: 'Thought leadership campaign for fintech growth', year: '2023' },
]

export default function Clients() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hoveredClient, setHoveredClient] = useState<Client | null>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => { mousePos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    const animate = () => {
      if (tooltipRef.current && hoveredClient) {
        tooltipRef.current.style.transform = `translate(${mousePos.current.x + 16}px, ${mousePos.current.y - 100}px)`
      }
      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [hoveredClient])

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.clients-header', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.client-item', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: '.clients-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-40 overflow-hidden" style={{ background: '#ffffff' }}>
      {/* Hover tooltip - desktop only */}
      <div
        ref={tooltipRef}
        className={`fixed top-0 left-0 z-50 pointer-events-none transition-opacity duration-300 hidden lg:block ${hoveredClient ? 'lg:opacity-100' : 'opacity-0'}`}
        style={{ willChange: 'transform', width: '320px' }}
      >
        {hoveredClient && (
          <div className="bg-[#030303] text-white p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-3">
              <img src={hoveredClient.logo} alt="" className="w-10 h-10 object-contain" />
              <div>
                <div className="font-bebas text-lg tracking-wider">{hoveredClient.name}</div>
                <div className="font-inter text-white/40 text-[10px] tracking-wider uppercase">{hoveredClient.industry}</div>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-anton text-3xl text-[#E52E3A]">{hoveredClient.metric}</span>
              <span className="font-inter text-white/40 text-[10px] uppercase tracking-wider">{hoveredClient.metricLabel}</span>
            </div>
            <p className="font-inter text-white/50 text-xs leading-relaxed mb-2">{hoveredClient.description}</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#4A80FF]" />
              <span className="font-inter text-white/30 text-[10px] tracking-wider">Since {hoveredClient.year}</span>
            </div>
          </div>
        )}
      </div>

      <div className="px-[4vw] max-w-7xl mx-auto">
        <div className="clients-header flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">Trusted By</span>
        </div>

        <div className="clients-header flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            BRANDS<br /><span className="text-[#E52E3A]">I'VE ELEVATED</span>
          </h2>
          <p className="font-inter text-[#030303]/50 text-base max-w-md leading-relaxed">
            From Fortune 500s to disruptive startups, these brands trusted me to transform their digital presence.
          </p>
        </div>

        <div className="clients-header mb-16 relative overflow-hidden" data-cursor="explore">
          <img src="/images/brands-network.jpg" alt="Brand Network" className="w-full h-[250px] md:h-[350px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-white/80" />
        </div>

        {/* Logo grid with B&W effect */}
        <div className="clients-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {clients.map((client) => (
            <div
              key={client.name}
              className="client-item group relative bg-[#fafafa] p-8 md:p-10 flex flex-col items-center justify-center hover:bg-[#030303] transition-all duration-500 border border-[#030303]/5 overflow-hidden"
              data-cursor="focus"
              onMouseEnter={() => setHoveredClient(client)}
              onMouseLeave={() => setHoveredClient(null)}
            >
              {/* B&W logo that turns colored on hover */}
              <div className="relative w-16 h-16 md:w-20 md:h-20 mb-3 flex items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                />
              </div>
              <span className="font-bebas text-sm md:text-base text-[#030303]/30 group-hover:text-white/70 tracking-widest transition-colors duration-500 text-center">
                {client.name}
              </span>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#E52E3A] via-[#4A80FF] to-[#D98CAB] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Users, value: '50+', label: 'Global Clients' },
            { icon: Globe, value: '12', label: 'Countries' },
            { icon: TrendingUp, value: '98%', label: 'Retention' },
            { icon: Award, value: '15', label: 'Industries' },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="group text-center p-6 bg-[#fafafa] border border-[#030303]/5 hover:border-[#E52E3A]/20 transition-all duration-500">
                <Icon size={20} className="mx-auto mb-3 text-[#E52E3A]/40 group-hover:text-[#E52E3A] transition-colors" />
                <div className="font-anton text-[clamp(2rem,5vw,3.5rem)] leading-none text-[#E52E3A]">{stat.value}</div>
                <div className="font-inter text-[#030303]/40 text-[10px] tracking-widest uppercase mt-2">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
