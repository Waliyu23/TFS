import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Shield, Users, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    icon: Zap,
    title: 'Excellence',
    description:
      'We deliver work that exceeds expectations. Every installation, every connection, every project is completed to the highest professional standards.',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description:
      'Safety is at the core of everything we do. We follow strict protocols and Ghana electrical codes to protect our team and our clients.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description:
      'We listen to our clients and tailor solutions to their specific needs. Your satisfaction is our measure of success.',
  },
  {
    icon: Award,
    title: 'Integrity',
    description:
      'Honest pricing, transparent communication, and reliable service. We build long-term relationships based on trust.',
  },
]

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null)
  const storyRef = useRef<HTMLElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)
  const teamRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.reveal'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
    }

    if (storyRef.current) {
      gsap.fromTo(
        storyRef.current.querySelectorAll('.reveal'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }

    if (valuesRef.current) {
      const cards = valuesRef.current.querySelectorAll('.value-card')
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }

    if (teamRef.current) {
      gsap.fromTo(
        teamRef.current.querySelectorAll('.reveal'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }
  }, [])

  return (
    <main>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundColor: 'var(--deep-navy)',
          minHeight: '50vh',
          padding: '120px 24px 80px',
        }}
      >
        <div>
          <span className="reveal font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
            ABOUT US
          </span>
          <h1 className="reveal font-h1 text-white">Our Story</h1>
          <p className="reveal font-body-lg mt-6 max-w-2xl mx-auto" style={{ color: 'var(--white-70)' }}>
            From humble beginnings to becoming one of Kumasi's most trusted electrical engineering
            companies.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="section-padding bg-light-gray">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="reveal font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
                OUR JOURNEY
              </span>
              <h2 className="reveal font-h2 text-deep-navy">
                Building Trust, One Connection at a Time
              </h2>
              <p className="reveal font-body text-dark-gray mt-6">
                TFS Electrical Engineering & Construction Company Ltd. was founded with a simple
                mission: to provide professional, reliable electrical services to homes and
                businesses across Kumasi and the Ashanti Region.
              </p>
              <p className="reveal font-body text-dark-gray mt-4">
                Over the years, we have grown from a small domestic wiring service to a full-scale
                electrical engineering company handling industrial installations, transformer works,
                CCTV systems, and air conditioning services.
              </p>
              <p className="reveal font-body text-dark-gray mt-4">
                Our team of certified electricians and engineers brings decades of combined
                experience to every project. We are committed to using quality materials, following
                best practices, and delivering results that stand the test of time.
              </p>
            </div>
            <div className="reveal relative overflow-hidden rounded-lg" style={{ maxHeight: '500px' }}>
              <img
                src="/images/about-team.jpg"
                alt="TFS Team"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="content-max-width">
          <div className="text-center mb-12 lg:mb-16">
            <span className="font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
              WHAT DRIVES US
            </span>
            <h2 className="font-h2 text-deep-navy">Our Core Values</h2>
          </div>

          <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="value-card text-center p-8 rounded-lg transition-all duration-400 hover:-translate-y-1"
                  style={{
                    backgroundColor: 'var(--light-gray)',
                    boxShadow: '0 4px 20px rgba(10,22,40,0.04)',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      '0 12px 40px rgba(10,22,40,0.08)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      '0 4px 20px rgba(10,22,40,0.04)'
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                    style={{ backgroundColor: 'var(--red-10)' }}
                  >
                    <Icon size={28} style={{ color: 'var(--deep-red)' }} />
                  </div>
                  <h3 className="font-h3 text-deep-navy mt-5">{value.title}</h3>
                  <p className="font-body text-dark-gray mt-3">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section ref={teamRef} className="section-padding bg-light-gray">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="reveal relative overflow-hidden rounded-lg order-2 lg:order-1" style={{ maxHeight: '500px' }}>
              <img
                src="/images/service-industrial.jpg"
                alt="Industrial work"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="reveal font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
                WHY TFS
              </span>
              <h2 className="reveal font-h2 text-deep-navy">
                The TFS Advantage
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  'Certified and experienced electricians',
                  'Quality materials from trusted suppliers',
                  'Competitive pricing with no hidden costs',
                  'On-time project completion guarantee',
                  '24/7 emergency support available',
                  'Full compliance with Ghana electrical codes',
                  'Comprehensive warranty on all installations',
                ].map((item) => (
                  <li key={item} className="reveal flex items-start gap-3">
                    <span
                      className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: 'var(--deep-red)' }}
                    />
                    <span className="font-body text-dark-gray">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
