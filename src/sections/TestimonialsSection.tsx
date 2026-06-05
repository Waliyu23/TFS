import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      'TFS handled the complete electrical installation for our new factory in Kumasi. Professional team, on-time delivery, and the work exceeded our expectations. Highly recommended.',
    name: 'Kwame Asante',
    role: 'Operations Manager, Golden Star Foods',
    avatar: '/images/avatar-1.jpg',
  },
  {
    quote:
      'The CCTV system they installed gives us complete visibility across our warehouse. The image quality is outstanding and the team was incredibly knowledgeable.',
    name: 'Abena Owusu',
    role: 'Director, Asafo Logistics',
    avatar: '/images/avatar-2.jpg',
  },
  {
    quote:
      'From transformer installation to line works, TFS delivered everything as promised. Their expertise in industrial electrical systems is unmatched in the region.',
    name: 'Emmanuel Boakye',
    role: 'CEO, Kumasi Steel Works',
    avatar: '/images/avatar-3.jpg',
  },
]

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardsRef.current) return
    const cards = cardsRef.current.querySelectorAll('.testimonial-card')
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  useEffect(() => {
    if (!marqueeRef.current) return
    const track = marqueeRef.current.querySelector('.marquee-track') as HTMLElement
    if (!track) return

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 20,
      ease: 'none',
      repeat: -1,
    })

    const handleMouseMove = (e: MouseEvent) => {
      const speed = (e.pageX / window.innerWidth - 0.5) * 0.6 + 1
      tween.timeScale(speed)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      tween.kill()
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const marqueeText = 'TFS ELECTRICAL '
  const repeatedText = marqueeText.repeat(10)

  return (
    <>
      <section ref={sectionRef} className="section-padding bg-light-gray">
        <div className="content-max-width">
          <span className="font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
            CLIENT STORIES
          </span>
          <h2 className="font-h1 text-deep-navy mb-12 lg:mb-16">
            Trusted by Businesses<br />Across Ghana
          </h2>

          <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="testimonial-card bg-white rounded-lg p-10 lg:p-12 relative transition-all duration-400 hover:-translate-y-1"
                style={{
                  boxShadow: '0 4px 20px rgba(10,22,40,0.04)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 12px 40px rgba(10,22,40,0.08)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 4px 20px rgba(10,22,40,0.04)'
                }}
              >
                <span
                  className="absolute top-6 left-8 font-bold select-none"
                  style={{
                    fontSize: '96px',
                    lineHeight: 1,
                    color: 'var(--red-10)',
                    fontFamily: 'Georgia, serif',
                  }}
                >
                  &ldquo;
                </span>
                <p
                  className="font-body-lg text-deep-navy italic mt-16 relative"
                  style={{ zIndex: 1 }}
                >
                  {t.quote}
                </p>
                <div className="flex items-center gap-4 mt-8">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-h3 text-deep-navy" style={{ fontSize: '16px' }}>
                      {t.name}
                    </p>
                    <p className="font-body text-dark-gray text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div
        ref={marqueeRef}
        className="overflow-hidden py-10"
        style={{ backgroundColor: 'var(--deep-navy)' }}
        aria-hidden="true"
      >
        <div
          className="marquee-track flex whitespace-nowrap will-change-transform"
          style={{ width: 'max-content' }}
        >
          <span
            className="font-marquee inline-block px-8 transition-colors duration-300"
            style={{
              color: 'transparent',
              WebkitTextStroke: '2px rgba(255,255,255,0.15)',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e) => {
              ;(e.target as HTMLElement).style.color = '#FFFFFF'
              ;(e.target as HTMLElement).style.webkitTextStroke = '2px #FFFFFF'
            }}
            onMouseLeave={(e) => {
              ;(e.target as HTMLElement).style.color = 'transparent'
              ;(e.target as HTMLElement).style.webkitTextStroke =
                '2px rgba(255,255,255,0.15)'
            }}
          >
            {repeatedText}
          </span>
          <span
            className="font-marquee inline-block px-8 transition-colors duration-300"
            style={{
              color: 'transparent',
              WebkitTextStroke: '2px rgba(255,255,255,0.15)',
              textTransform: 'uppercase',
            }}
            onMouseEnter={(e) => {
              ;(e.target as HTMLElement).style.color = '#FFFFFF'
              ;(e.target as HTMLElement).style.webkitTextStroke = '2px #FFFFFF'
            }}
            onMouseLeave={(e) => {
              ;(e.target as HTMLElement).style.color = 'transparent'
              ;(e.target as HTMLElement).style.webkitTextStroke =
                '2px rgba(255,255,255,0.15)'
            }}
          >
            {repeatedText}
          </span>
        </div>
      </div>
    </>
  )
}
