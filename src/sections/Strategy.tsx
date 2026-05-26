import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, TrendingUp, Users, MousePointer } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const caseStudies = [
  {
    image: '/images/card1.jpg',
    logo: '/logos/luxe.png',
    title: 'LUXE FASHION HOUSE',
    category: 'BRAND STRATEGY',
    date: 'JAN 2023 — JUN 2023',
    metric: '+340%',
    metricLabel: 'Engagement Growth',
    description: 'Complete digital transformation for a luxury fashion brand, repositioning their online presence and driving unprecedented engagement across all digital touchpoints.',
    services: ['Strategy', 'Social Media', 'Content'],
  },
  {
    image: '/images/card2.jpg',
    logo: '/logos/redbull.png',
    title: 'RED BULL INDIA',
    category: 'VIRAL CAMPAIGN',
    date: 'MAR 2024 — MAY 2024',
    metric: '12M+',
    metricLabel: 'Organic Reach',
    description: 'Orchestrated a multi-platform viral campaign that generated 12 million organic impressions in 48 hours through extreme sports influencer network.',
    services: ['Viral Marketing', 'Influencer', 'Video'],
  },
  {
    image: '/images/card3.jpg',
    logo: '/logos/techflow.png',
    title: 'TECHFLOW STARTUP',
    category: 'GROWTH MARKETING',
    date: 'AUG 2022 — DEC 2024',
    metric: '8x',
    metricLabel: 'Customer Acquisition',
    description: 'Data-driven growth strategy that 8x\'d customer acquisition while reducing CAC by 45% through precision-targeted digital channels.',
    services: ['SEO', 'SEM', 'Analytics'],
  },
  {
    image: '/images/card4.jpg',
    logo: '/logos/nexus.png',
    title: 'NEXUS MEDIA GROUP',
    category: 'SOCIAL MEDIA',
    date: 'FEB 2023 — ONGOING',
    metric: '+520%',
    metricLabel: 'Follower Growth',
    description: 'Community-first social strategy that built a cult following and turned passive audiences into active brand evangelists across platforms.',
    services: ['Social Media', 'Content', 'Community'],
  },
]

export default function Strategy() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo('.strategy-header', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })

      sectionRef.current!.querySelectorAll('.case-card').forEach((card, i) => {
        gsap.fromTo(card, { y: 80, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none reverse' },
          delay: i * 0.15,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="strategy" className="relative w-full py-24 md:py-40" style={{ background: '#ffffff' }}>
      <div className="px-[4vw] max-w-7xl mx-auto">
        <div className="strategy-header flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">Selected Work</span>
        </div>

        <div className="strategy-header flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            CASE<br /><span className="text-[#E52E3A]">STUDIES</span>
          </h2>
          <p className="font-inter text-[#030303]/50 text-base max-w-md leading-relaxed">
            Campaigns that redefined what's possible in digital marketing — from viral sensations to sustained growth engines.
          </p>
        </div>

        <div className="tilt-container">
          <div className="image-grid grid grid-cols-1 md:grid-cols-2 gap-10">
            {caseStudies.map((study) => (
              <div key={study.title} className="case-card image-card group" data-cursor="view">
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: 'clamp(280px, 30vw, 420px)' }}>
                  <img src={study.image} alt={study.title} className="card-img w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#030303]/0 group-hover:bg-[#030303]/30 transition-all duration-500" />
                  
                  {/* Company logo badge */}
                  <div className="absolute top-4 left-4 bg-white p-2 shadow-lg">
                    <img src={study.logo} alt={study.title} className="w-10 h-10 object-contain" />
                  </div>

                  {/* Category + Date badge */}
                  <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                    <div className="bg-white px-4 py-2 border-l-4 border-[#E52E3A]">
                      <span className="font-inter text-[#030303] text-[10px] tracking-widest uppercase font-medium">{study.category}</span>
                    </div>
                    <div className="bg-[#030303] px-4 py-2 flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <Calendar size={10} className="text-white/60" />
                      <span className="font-inter text-white/80 text-[9px] tracking-wider uppercase">{study.date}</span>
                    </div>
                  </div>

                  {/* Metric badge */}
                  <div className="absolute bottom-4 right-4 bg-[#E52E3A] px-5 py-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <span className="font-anton text-white text-3xl">{study.metric}</span>
                  </div>
                </div>

                {/* Caption */}
                <div className="caption-block relative p-6 bg-[#fafafa] border border-[#030303]/5">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#E52E3A] via-[#4A80FF] to-[#D98CAB] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-bebas text-2xl text-[#030303] tracking-wide group-hover:text-[#E52E3A] transition-colors duration-300">
                        {study.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar size={10} className="text-[#030303]/30" />
                        <span className="font-inter text-[#030303]/30 text-[10px] tracking-wider uppercase">{study.date}</span>
                      </div>
                    </div>
                  </div>

                  <p className="font-inter text-[#030303]/40 text-sm leading-relaxed mb-4">
                    {study.description}
                  </p>

                  {/* Service tags */}
                  <div className="flex items-center gap-2 mb-3">
                    {study.services.map((s) => (
                      <span key={s} className="font-inter text-[9px] tracking-wider uppercase bg-[#030303]/5 text-[#030303]/50 px-2 py-1 group-hover:bg-[#E52E3A]/10 group-hover:text-[#E52E3A] transition-all duration-300">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-3 border-t border-[#030303]/5">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp size={12} className="text-[#E52E3A]" />
                      <span className="font-inter text-[#E52E3A] text-xs font-medium">{study.metric}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={12} className="text-[#4A80FF]" />
                      <span className="font-inter text-[#030303]/40 text-xs">{study.metricLabel}</span>
                    </div>
                    <div className="flex items-center gap-1.5 ml-auto">
                      <MousePointer size={12} className="text-[#030303]/20 group-hover:text-[#E52E3A] transition-colors" />
                      <span className="font-inter text-[#030303]/20 text-[10px] tracking-wider uppercase group-hover:text-[#E52E3A] transition-colors">View Case</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Presentation image */}
        <div className="mt-24 strategy-header relative overflow-hidden" data-cursor="explore">
          <img src="/images/presentation.jpg" alt="Presentation" className="w-full h-[300px] md:h-[450px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="font-inter text-[#030303] text-xs tracking-widest uppercase bg-white/95 backdrop-blur-sm px-5 py-3 border-l-4 border-[#E52E3A] font-medium">
              Speaking at Global Marketing Summit 2025
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
