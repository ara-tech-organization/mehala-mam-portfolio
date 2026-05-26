import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { icon: Instagram, label: 'INSTAGRAM', href: '#' },
  { icon: Linkedin, label: 'LINKEDIN', href: 'https://www.linkedin.com/in/mehakumar/' },
  { icon: Twitter, label: 'TWITTER', href: '#' },
  { icon: Mail, label: 'HELLO@MEHALA.COM', href: 'mailto:hello@mehala.com' },
]

const footerLinks = [
  { label: 'Strategy', href: '#strategy' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.footer-cta', { y: 80, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
      })
      gsap.fromTo('.footer-link-item', { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out',
        scrollTrigger: { trigger: '.footer-links', start: 'top 90%', toggleActions: 'play none none reverse' },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) { e.preventDefault(); const el = document.querySelector(href); if (el) el.scrollIntoView({ behavior: 'smooth' }) }
  }

  return (
    <footer ref={sectionRef} id="contact" className="relative w-full" style={{ background: '#030303' }}>
      <div className="bg-white py-24 md:py-40">
        <div className="px-[4vw] max-w-7xl mx-auto">
          <div className="footer-cta mb-16 relative overflow-hidden" data-cursor="explore">
            <img src="/images/content.jpg" alt="Content" className="w-full h-[250px] md:h-[350px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/40" />
          </div>

          <div className="footer-cta text-center">
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-20 h-[2px] bg-gradient-to-r from-transparent to-[#E52E3A]" />
              <span className="font-inter text-[#E52E3A] text-[11px] tracking-[0.3em] uppercase font-medium">Start a Project</span>
              <div className="w-20 h-[2px] bg-gradient-to-l from-transparent to-[#E52E3A]" />
            </div>

            <h2 className="font-anton text-[clamp(4rem,14vw,12rem)] leading-[0.85] text-[#E52E3A] uppercase tracking-tighter">
              LET'S BUILD.
            </h2>

            <p className="font-inter text-[#030303]/40 text-base max-w-lg mx-auto mt-8 leading-relaxed">
              Ready to transform your brand? Let's discuss how data-driven strategy and creative excellence can accelerate your growth.
            </p>

            <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:hello@mehala.com" className="btn-primary inline-flex items-center gap-3" data-cursor="email">
                <Mail size={16} /><span>Start a Conversation</span>
              </a>
              <a href="https://www.linkedin.com/in/mehakumar/" target="_blank" rel="noopener noreferrer" className="font-inter text-[#030303]/40 text-xs tracking-[0.2em] uppercase hover:text-[#E52E3A] transition-colors duration-300 flex items-center gap-2 border border-[#030303]/10 px-6 py-4 hover:border-[#E52E3A]" data-cursor="link">
                <Linkedin size={14} /><span>Connect on LinkedIn</span><ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="px-[4vw] max-w-7xl mx-auto py-16">
        <hr className="hr-accent mb-16" />
        <div className="footer-links grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="footer-link-item">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-anton text-white text-3xl tracking-tight">MEHALA</span>
              <span className="w-2 h-2 rounded-full bg-[#E52E3A]" />
            </div>
            <p className="font-inter text-white/30 text-sm leading-relaxed max-w-xs">
              Digital marketing strategist and agency CEO, transforming brands through data-driven campaigns since 2014.
            </p>
          </div>
          <div className="footer-link-item">
            <h4 className="font-bebas text-white text-base tracking-[0.2em] mb-4">NAVIGATION</h4>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="font-inter text-white/30 text-sm hover:text-[#E52E3A] transition-colors duration-300 w-fit" data-cursor="link">{link.label}</a>
              ))}
            </div>
          </div>
          <div className="footer-link-item">
            <h4 className="font-bebas text-white text-base tracking-[0.2em] mb-4">CONNECT</h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a key={link.label} href={link.href} className="font-inter text-white/30 text-sm hover:text-[#E52E3A] transition-colors duration-300 flex items-center gap-2 w-fit group" data-cursor="link" target="_blank" rel="noopener noreferrer">
                    <Icon size={14} className="group-hover:text-[#E52E3A] transition-colors" />
                    <span className="border-b border-white/10 group-hover:border-[#E52E3A] transition-colors">{link.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <span className="font-inter text-white/20 text-[10px] tracking-[0.3em] uppercase">&copy; 2026 Mehala Kumar. All Rights Reserved.</span>
          <span className="font-inter text-white/20 text-[10px] tracking-[0.3em] uppercase">Crafted with precision & passion</span>
        </div>
      </div>
      <div className="h-2 bg-gradient-to-r from-[#E52E3A] via-[#4A80FF] to-[#D98CAB]" />
    </footer>
  )
}
