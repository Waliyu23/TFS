import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const btnRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    gsap.fromTo(
      headlineRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
    gsap.fromTo(
      btnRef.current,
      { y: 15, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center justify-center text-center overflow-hidden"
      style={{
        backgroundColor: 'var(--deep-red)',
        minHeight: '400px',
        padding: '80px 24px',
      }}
    >
      {/* Diagonal stripe pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.3) 20px, rgba(255,255,255,0.3) 21px)',
        }}
      />

      <div className="relative" style={{ zIndex: 1 }}>
        <h2 ref={headlineRef} className="font-h1 text-white">
          Ready to Power<br />Your Next Project?
        </h2>
        <p
          className="font-body-lg mt-4 max-w-xl mx-auto"
          style={{ color: 'var(--white-70)' }}
        >
          Contact us today for a free consultation and quote.
        </p>
        <Link
          ref={btnRef}
          to="/contact"
          className="inline-block mt-8 font-cta px-12 py-4 rounded transition-all duration-300"
          style={{
            backgroundColor: 'var(--pure-white)',
            color: 'var(--deep-red)',
          }}
          onMouseEnter={(e) => {
            ;(e.target as HTMLElement).style.backgroundColor = 'var(--light-gray)'
          }}
          onMouseLeave={(e) => {
            ;(e.target as HTMLElement).style.backgroundColor = 'var(--pure-white)'
          }}
        >
          Get in Touch
        </Link>
      </div>
    </section>
  )
}
