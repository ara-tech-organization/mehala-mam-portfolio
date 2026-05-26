import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'

const PARTICLE_COUNT = typeof window !== 'undefined' && window.innerWidth < 768 ? 800 : 2000

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x030303, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 50

    const mouse = new THREE.Vector2(0, 0)
    const targetMouse = new THREE.Vector2(0, 0)
    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    const originalPositions = new Float32Array(PARTICLE_COUNT * 3)

    const colorPalette = [new THREE.Color('#E52E3A'), new THREE.Color('#4A80FF'), new THREE.Color('#D98CAB'), new THREE.Color('#ffffff'), new THREE.Color('#ff6b8a')]

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 120
      positions[i3 + 1] = (Math.random() - 0.5) * 80
      positions[i3 + 2] = (Math.random() - 0.5) * 60
      originalPositions[i3] = positions[i3]
      originalPositions[i3 + 1] = positions[i3 + 1]
      originalPositions[i3 + 2] = positions[i3 + 2]
      velocities[i3] = (Math.random() - 0.5) * 0.02
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.02
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.02
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      colors[i3] = color.r; colors[i3 + 1] = color.g; colors[i3 + 2] = color.b
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({ size: 0.15, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })
    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    let animationId: number
    const clock = new THREE.Clock()
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      mouse.x += (targetMouse.x - mouse.x) * 0.05
      mouse.y += (targetMouse.y - mouse.y) * 0.05

      const posArray = geometry.attributes.position.array as Float32Array
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        posArray[i3] += velocities[i3] + Math.sin(elapsed * 0.5 + i * 0.01) * 0.01
        posArray[i3 + 1] += velocities[i3 + 1] + Math.cos(elapsed * 0.3 + i * 0.01) * 0.01
        posArray[i3 + 2] += velocities[i3 + 2]
        const dx = mouse.x * 60 - posArray[i3]
        const dy = mouse.y * 40 - posArray[i3 + 1]
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 25) { const force = (25 - dist) / 25 * 0.02; posArray[i3] -= dx * force; posArray[i3 + 1] -= dy * force }
        posArray[i3] += (originalPositions[i3] - posArray[i3]) * 0.005
        posArray[i3 + 1] += (originalPositions[i3 + 1] - posArray[i3 + 1]) * 0.005
        posArray[i3 + 2] += (originalPositions[i3 + 2] - posArray[i3 + 2]) * 0.005
        if (Math.abs(posArray[i3]) > 80) posArray[i3] *= -0.8
        if (Math.abs(posArray[i3 + 1]) > 50) posArray[i3 + 1] *= -0.8
        if (Math.abs(posArray[i3 + 2]) > 40) posArray[i3 + 2] *= -0.8
      }
      geometry.attributes.position.needsUpdate = true
      particles.rotation.y = elapsed * 0.02
      particles.rotation.x = Math.sin(elapsed * 0.1) * 0.05
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight) }
    window.addEventListener('resize', handleResize)

    return () => { cancelAnimationFrame(animationId); window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('resize', handleResize); geometry.dispose(); material.dispose(); renderer.dispose() }
  }, [])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })
    if (titleRef.current) {
      tl.fromTo(titleRef.current.querySelectorAll('.hero-title-line'), { y: 140, opacity: 0, rotateX: -50 }, {
        y: 0, opacity: 1, rotateX: 0, duration: 1.6, ease: 'power4.out', stagger: 0.18
      })
    }
    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.6')
    }
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden" style={{ background: '#030303' }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030303] z-[1]" />

      <div className="relative z-10 h-full flex flex-col justify-center px-[4vw]">
        <div className="max-w-7xl">
          <div className="absolute top-24 left-[4vw] opacity-[0.04] hidden md:block">
            <span className="font-anton text-[22rem] leading-none text-white">01</span>
          </div>

          <div ref={titleRef} className="mt-8" style={{ perspective: '1000px' }}>
            <div className="overflow-hidden">
              <h1 className="hero-title-line font-anton text-[clamp(4rem,14vw,14rem)] leading-[0.85] text-white uppercase tracking-tighter">
                MEHALA
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="hero-title-line font-anton text-[clamp(4rem,14vw,14rem)] leading-[0.85] text-[#E52E3A] uppercase tracking-tighter">
                KUMAR
              </h1>
            </div>
          </div>

          <div ref={subtitleRef} className="mt-10 max-w-xl">
            <p className="font-inter text-white text-xl md:text-2xl leading-relaxed tracking-wide">
              DIGITAL MARKETING STRATEGIST & AGENCY CEO
            </p>
            <p className="font-inter text-white text-sm md:text-base mt-3 tracking-[0.2em] uppercase">
              Transforming brands through data-driven strategies since 2014
            </p>
          </div>

          <div className="mt-10 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
            <a href="#strategy" onClick={(e) => { e.preventDefault(); document.querySelector('#strategy')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary" data-cursor="view">
              Explore Work
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="font-inter text-white/40 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors duration-300" data-cursor="link">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-[4vw] right-[4vw] flex flex-col gap-4 sm:flex-row items-start sm:items-end justify-between">
          <div className="hidden sm:flex items-center gap-4">
            <div className="w-16 h-[2px] bg-[#E52E3A]" />
            <span className="font-inter text-white/20 text-[10px] tracking-[0.3em] uppercase">Studio (2026) — Digital Alchemist</span>
          </div>
          <div className="hidden md:flex items-center gap-3 scroll-indicator">
            <span className="font-inter text-white/15 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none" className="opacity-15">
              <rect x="1" y="1" width="10" height="18" rx="5" stroke="white" strokeWidth="1" />
              <circle cx="6" cy="6" r="2" fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
