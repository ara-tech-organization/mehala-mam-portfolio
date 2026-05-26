import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, Lightbulb, Rocket, BarChart3, RefreshCw } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { icon: Search, number: '01', title: 'RESEARCH', description: 'Deep-dive market analysis, competitor benchmarking, and audience segmentation to uncover growth opportunities.', color: '#E52E3A' },
  { icon: Lightbulb, number: '02', title: 'STRATEGY', description: 'Data-driven campaign architecture with clear KPIs, channel selection, and creative direction.', color: '#E52E3A' },
  { icon: Rocket, number: '03', title: 'EXECUTION', description: 'Precision deployment across all channels with real-time monitoring and agile adjustments.', color: '#E52E3A' },
  { icon: BarChart3, number: '04', title: 'ANALYTICS', description: 'Comprehensive performance tracking with custom dashboards and actionable insights.', color: '#4A80FF' },
  { icon: RefreshCw, number: '05', title: 'OPTIMIZATION', description: 'Continuous A/B testing, iteration, and scaling of winning strategies for sustained growth.', color: '#4A80FF' },
]

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.process-header', { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.step-card', { x: -40, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.steps-container', start: 'top 80%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-40 overflow-hidden" style={{ background: '#fafafa' }}>
      <div className="px-[4vw] max-w-7xl mx-auto">
        <div className="process-header flex items-center gap-4 mb-4">
          <div className="w-16 h-[2px] bg-[#E52E3A]" />
          <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">How I Work</span>
        </div>

        <div className="process-header flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
          <h2 className="font-anton text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-[#030303] uppercase">
            THE<br /><span className="text-[#E52E3A]">PROCESS</span>
          </h2>
          <p className="font-inter text-[#030303]/50 text-base max-w-md leading-relaxed">
            A proven five-step methodology that turns data into strategy, strategy into action, and action into results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="process-header relative" data-cursor="explore">
            <img src="/images/process.jpg" alt="Process" className="w-full h-auto" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-[4px] border-b-[4px] border-[#E52E3A] hidden sm:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-[4px] border-t-[4px] border-[#E52E3A] hidden sm:block" />
          </div>

          <div className="steps-container flex flex-col gap-5">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="step-card group flex items-start gap-6 p-6 bg-white border border-[#030303]/5 hover:border-[#E52E3A]/30 hover:shadow-lg transition-all duration-500" data-cursor="focus">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 flex items-center justify-center border-2 transition-all duration-500 group-hover:scale-110" style={{ borderColor: step.color }}>
                      <Icon size={24} style={{ color: step.color }} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-anton text-3xl text-[#E52E3A]/20 group-hover:text-[#E52E3A]/40 transition-colors">{step.number}</span>
                      <h3 className="font-bebas text-xl text-[#030303] tracking-wider group-hover:text-[#E52E3A] transition-colors duration-300">{step.title}</h3>
                    </div>
                    <p className="font-inter text-[#030303]/50 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
