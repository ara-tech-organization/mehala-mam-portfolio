import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, TrendingUp, Globe, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const awards = [
  { icon: Award, title: 'DIGITAL MARKETER OF THE YEAR', org: 'Marketing Excellence Awards 2025', color: '#E52E3A' },
  { icon: TrendingUp, title: 'BEST VIRAL CAMPAIGN', org: 'Social Media Week 2024', color: '#E52E3A' },
  { icon: Globe, title: 'TOP 50 MARKETING LEADERS', org: 'Forbes India 2024', color: '#4A80FF' },
  { icon: Users, title: 'AGENCY OF THE YEAR', org: 'AdAge India Awards 2025', color: '#4A80FF' },
]

const milestones = [
  { year: '2014', event: 'Founded the agency with 2 clients' },
  { year: '2017', event: 'Expanded to 25+ team members' },
  { year: '2020', event: 'Launched international operations' },
  { year: '2023', event: 'Crossed $10M revenue milestone' },
  { year: '2025', event: 'Named Agency of the Year' },
]

export default function Awards() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.awards-header', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.award-card', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.awards-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.timeline-item', { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.timeline-container', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-40 overflow-hidden" style={{ background: '#ffffff' }}>
      <div className="px-[4vw] max-w-7xl mx-auto">
        <div className="awards-header flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">Recognition</span>
        </div>

        <div className="awards-header flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            AWARDS &<br /><span className="text-[#E52E3A]">MILESTONES</span>
          </h2>
          <p className="font-inter text-[#030303]/50 text-base max-w-md leading-relaxed">
            Industry recognition for campaigns that broke records and set new benchmarks in digital marketing.
          </p>
        </div>

        <div className="awards-header mb-16 relative overflow-hidden" data-cursor="explore">
          <img src="/images/awards.jpg" alt="Awards" className="w-full h-[300px] md:h-[400px] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-[2px] bg-[#E52E3A]" />
              <span className="font-inter text-[#030303] text-xs tracking-widest uppercase font-medium">Celebrating Excellence</span>
            </div>
          </div>
        </div>

        <div className="awards-grid grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {awards.map((award) => {
            const Icon = award.icon
            return (
              <div key={award.title} className="award-card group flex items-start gap-4 sm:gap-5 p-5 sm:p-8 bg-[#fafafa] hover:bg-[#E52E3A] transition-all duration-500 border border-[#030303]/5" data-cursor="view">
                <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-white group-hover:bg-white/20 transition-all duration-500">
                  <Icon size={28} style={{ color: award.color }} className="group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="font-bebas text-xl text-[#030303] group-hover:text-white tracking-wider transition-colors duration-500 mb-1">{award.title}</h3>
                  <p className="font-inter text-[#030303]/40 group-hover:text-white/70 text-sm transition-colors duration-500">{award.org}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="awards-header flex items-center gap-4 mb-10">
          <div className="w-16 h-[2px] bg-[#4A80FF]" />
          <span className="font-inter text-[#4A80FF] text-[11px] tracking-[0.3em] uppercase font-medium">Our Journey</span>
        </div>

        <div className="timeline-container grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {milestones.map((m, i) => (
            <div key={m.year} className="timeline-item relative">
              <div className="flex flex-col items-center text-center">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 mb-4 ${i === milestones.length - 1 ? 'border-[#E52E3A] bg-[#E52E3A]' : 'border-[#030303]/10'}`}>
                  <span className={`font-anton text-base sm:text-lg ${i === milestones.length - 1 ? 'text-white' : 'text-[#030303]/30'}`}>{m.year.slice(2)}</span>
                </div>
                {i < milestones.length - 1 && <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] right-0 h-[2px] bg-[#030303]/5" />}
                <h4 className="font-bebas text-lg sm:text-xl text-[#030303] tracking-wider mb-2">{m.year}</h4>
                <p className="font-inter text-[#030303]/50 text-[11px] sm:text-xs leading-relaxed max-w-[200px]">{m.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
