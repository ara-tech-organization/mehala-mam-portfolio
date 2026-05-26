import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const navLinks = [
  { label: 'STRATEGY', href: '#strategy' },
  { label: 'ANALYTICS', href: '#analytics' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 100) }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.5 })
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav ref={navRef} className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className="mx-[4vw] flex items-center justify-between">
        <a href="#" className="glass-dark rounded-full px-6 py-3 flex items-center gap-3" data-cursor="link">
          <span className="font-anton text-white text-xl tracking-tight">MEHALA</span>
          <span className="w-2 h-2 rounded-full bg-[#E52E3A]" />
        </a>

        <div className="hidden md:flex glass-dark rounded-full px-2 py-2 items-center gap-1">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
              className="font-inter text-white text-[11px] tracking-[0.15em] px-5 py-2.5 hover:bg-white/10 rounded-full transition-all duration-300"
              data-cursor="link">{link.label}</a>
          ))}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden glass-dark rounded-full p-3 flex flex-col gap-1.5" data-cursor="action">
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass-dark mx-[4vw] mt-4 rounded-2xl p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={(e) => handleNavClick(e, link.href)}
              className="font-inter text-white text-sm tracking-widest py-3 border-b border-white/10 hover:text-[#E52E3A] transition-colors">{link.label}</a>
          ))}
        </div>
      )}
    </nav>
  )
}
