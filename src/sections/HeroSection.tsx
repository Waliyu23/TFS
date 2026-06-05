import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const overlineRef = useRef<HTMLSpanElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLAnchorElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })

    tl.fromTo(
      overlineRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
    )
    tl.fromTo(
      line1Ref.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      0.4
    )
    tl.fromTo(
      line2Ref.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
      0.55
    )
    tl.fromTo(
      subRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      0.8
    )
    tl.fromTo(
      ctaRef.current,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
      1.0
    )

    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = window.scrollY > 100 ? '0' : '1'
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(10,22,40,0.7) 0%, rgba(10,22,40,0.5) 40%, rgba(10,22,40,0.3) 70%, #F3F4F5 100%)',
        }}
      />

      {/* Content */}
      <div
        className="absolute bottom-0 left-0 right-0 content-max-width pb-16 sm:pb-24"
        style={{ zIndex: 2 }}
      >
        <span
          ref={overlineRef}
          className="font-overline block mb-4"
          style={{ color: 'var(--deep-red)' }}
        >
          ELECTRICAL ENGINEERING & CONSTRUCTION
        </span>
        <h1 className="font-display text-white">
          <span ref={line1Ref} className="block">
            Powering Ghana's
          </span>
          <span ref={line2Ref} className="block">
            Future
          </span>
        </h1>
        <p
          ref={subRef}
          className="font-body-lg mt-6 max-w-[560px]"
          style={{ color: 'var(--white-70)' }}
        >
          Industrial wiring, transformer installations, surveillance systems, and
          electrical goods — serving Kumasi and beyond since 2015.
        </p>
        <Link
          ref={ctaRef}
          to="/services"
          className="inline-block mt-8 font-cta text-white px-10 py-4 rounded transition-colors duration-300 hover:bg-[#A82335]"
          style={{ backgroundColor: 'var(--deep-red)' }}
        >
          Explore Our Services
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center transition-opacity duration-300"
        style={{ zIndex: 2 }}
      >
        <div className="relative w-[1px] h-10" style={{ backgroundColor: 'var(--white-50)' }}>
          <div
            className="absolute w-1.5 h-1.5 rounded-full left-1/2 -translate-x-1/2"
            style={{
              backgroundColor: 'var(--pure-white)',
              animation: 'scrollBounce 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollBounce {
          0%, 100% { top: 0; }
          50% { top: calc(100% - 6px); }
        }
      `}</style>
    </section>
  )
}
