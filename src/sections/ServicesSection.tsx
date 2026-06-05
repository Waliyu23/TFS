import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Home, TowerControl, Camera, Shield, Wind } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Zap,
    title: 'Industrial Wiring',
    description:
      'Complete electrical installations for factories, warehouses, and industrial facilities. Heavy-duty wiring, distribution panels, and power systems built to last.',
  },
  {
    icon: Home,
    title: 'Domestic Wiring',
    description:
      'Safe, reliable home electrical systems from new builds to renovations. Full compliance with Ghana electrical codes.',
  },
  {
    icon: TowerControl,
    title: 'Line Works & Transformers',
    description:
      'Overhead and underground power line installation, transformer mounting, and grid connection services.',
  },
  {
    icon: Camera,
    title: 'CCTV Installation',
    description:
      'High-definition surveillance systems for homes, businesses, and industrial sites. Remote viewing setup included.',
  },
  {
    icon: Shield,
    title: 'Surveillance Systems',
    description:
      'Integrated security solutions with DVR/NVR systems, motion detection, and 24/7 monitoring capabilities.',
  },
  {
    icon: Wind,
    title: 'Air Conditioning',
    description:
      'Professional AC installation, maintenance, and repair services. Split units, central systems, and industrial cooling.',
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardsRef.current) return
    const cards = cardsRef.current.querySelectorAll('.service-card')
    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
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

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-light-gray"
    >
      <div className="content-max-width">
        <span className="font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
          WHAT WE DO
        </span>
        <h2 className="font-h1 text-deep-navy mb-12 lg:mb-16">
          Comprehensive<br />Electrical Solutions
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="service-card bg-white rounded-lg p-8 lg:p-10 min-h-[320px] flex flex-col transition-all duration-400 hover:-translate-y-1"
                style={{
                  boxShadow: '0 4px 20px rgba(10,22,40,0.04)',
                  marginTop: i % 2 === 1 ? '0' : '0',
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
                <Icon
                  size={48}
                  style={{ color: 'var(--deep-red)' }}
                  strokeWidth={1.5}
                />
                <h3 className="font-h3 text-deep-navy mt-5">{service.title}</h3>
                <p className="font-body text-dark-gray mt-3 flex-1">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="font-cta mt-6 inline-flex items-center gap-2 group"
                  style={{ color: 'var(--deep-red)' }}
                >
                  Learn More
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
