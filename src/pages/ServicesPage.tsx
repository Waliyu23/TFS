import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Home, TowerControl, Camera, Shield, Wind, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Zap,
    title: 'Industrial Wiring',
    description:
      'Complete electrical installations for factories, warehouses, and industrial facilities. We handle heavy-duty wiring, three-phase power systems, motor controls, distribution panels, and industrial lighting. Our team ensures minimal downtime during installation and full compliance with industrial safety standards.',
    image: '/images/service-industrial.jpg',
    features: [
      'Three-phase power distribution',
      'Motor control centres',
      'Industrial lighting systems',
      'Cable tray and conduit installation',
      'Power factor correction',
      'Electrical maintenance contracts',
    ],
  },
  {
    icon: Home,
    title: 'Domestic Wiring',
    description:
      'Safe, reliable electrical systems for homes across Kumasi. From new construction wiring to renovations and upgrades, we ensure your home electrical system is modern, efficient, and code-compliant. We also offer fault finding and repair services.',
    image: '/images/service-domestic.jpg',
    features: [
      'New build wiring',
      'Renovation and upgrades',
      'Circuit breaker panel upgrades',
      'Lighting design and installation',
      'Socket and switch installation',
      'Electrical fault finding',
    ],
  },
  {
    icon: TowerControl,
    title: 'Line Works & Transformers',
    description:
      'Expert installation of overhead and underground power lines, transformer mounting, and grid connections. We work with ECG (Electricity Company of Ghana) specifications and provide turnkey solutions for power infrastructure projects.',
    image: '/images/service-transformer.jpg',
    features: [
      'Overhead line installation',
      'Underground cable laying',
      'Transformer mounting and commissioning',
      'Pole erection and maintenance',
      'Grid connection services',
      'Power infrastructure upgrades',
    ],
  },
  {
    icon: Camera,
    title: 'CCTV Installation',
    description:
      'Professional surveillance camera systems for homes, businesses, and industrial sites. We supply and install high-definition cameras with remote viewing capabilities, ensuring you can monitor your property from anywhere.',
    image: '/images/service-cctv.jpg',
    features: [
      'HD and 4K camera systems',
      'Dome, bullet, and PTZ cameras',
      'Remote viewing setup (mobile/PC)',
      'Night vision installation',
      'Wireless camera solutions',
      'Maintenance and support',
    ],
  },
  {
    icon: Shield,
    title: 'Surveillance Systems',
    description:
      'Integrated security solutions beyond just cameras. We design comprehensive surveillance ecosystems including DVR/NVR systems, motion detection, alarm integration, and 24/7 monitoring capabilities for complete peace of mind.',
    image: '/images/product-cctv-kit.jpg',
    features: [
      'DVR/NVR system setup',
      'Motion detection configuration',
      'Alarm system integration',
      'Video analytics setup',
      'Cloud storage solutions',
      'System training and handover',
    ],
  },
  {
    icon: Wind,
    title: 'Air Conditioning',
    description:
      'Professional AC installation, maintenance, and repair services. We handle split units, central systems, and industrial cooling solutions. Our technicians are trained on all major brands including Hisense, Samsung, LG, and Carrier.',
    image: '/images/service-ac.jpg',
    features: [
      'Split AC installation',
      'Central AC systems',
      'Industrial cooling solutions',
      'Regular maintenance contracts',
      'Repairs and refrigerant refill',
      'Ductwork design and installation',
    ],
  },
]

export default function ServicesPage() {
  const heroRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.reveal'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
    }

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.service-detail-card')
      cards.forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll('.reveal'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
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
            OUR SERVICES
          </span>
          <h1 className="reveal font-h1 text-white">What We Offer</h1>
          <p className="reveal font-body-lg mt-6 max-w-2xl mx-auto" style={{ color: 'var(--white-70)' }}>
            Comprehensive electrical engineering solutions for industrial, commercial, and
            residential clients across Ghana.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-padding bg-light-gray">
        <div ref={cardsRef} className="content-max-width space-y-20">
          {services.map((service, i) => {
            const Icon = service.icon
            const isReversed = i % 2 === 1
            return (
              <div
                key={service.title}
                className={`service-detail-card grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={isReversed ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="reveal flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'var(--red-10)' }}
                    >
                      <Icon size={28} style={{ color: 'var(--deep-red)' }} />
                    </div>
                    <span className="font-overline" style={{ color: 'var(--deep-red)' }}>
                      SERVICE {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="reveal font-h2 text-deep-navy">{service.title}</h2>
                  <p className="reveal font-body-lg text-dark-gray mt-4">
                    {service.description}
                  </p>
                  <ul className="reveal mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle
                          size={20}
                          style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }}
                        />
                        <span className="font-body text-dark-gray">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="reveal inline-block mt-8 font-cta text-white px-8 py-3 rounded transition-colors duration-300 hover:bg-[#A82335]"
                    style={{ backgroundColor: 'var(--deep-red)' }}
                  >
                    Request This Service
                  </Link>
                </div>
                <div
                  className={`reveal relative overflow-hidden rounded-lg ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  style={{ maxHeight: '450px' }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
