import { useState, useEffect, useRef } from 'react'
import { MapPin, Phone, Clock, Facebook, Instagram } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    gsap.fromTo(
      leftRef.current,
      { x: -40, opacity: 0 },
      {
        x: 0,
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
      rightRef.current,
      { x: 40, opacity: 0 },
      {
        x: 0,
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
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  const inputClass =
    'w-full bg-transparent border-0 border-b font-body py-3 px-0 outline-none transition-colors duration-300 focus:border-deep-red'

  return (
    <section ref={sectionRef} className="section-padding bg-light-gray" id="contact">
      <div className="content-max-width">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left Column */}
          <div ref={leftRef} className="lg:col-span-3">
            <span className="font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
              GET IN TOUCH
            </span>
            <h2 className="font-h1 text-deep-navy">Contact Us</h2>
            <p className="font-body-lg text-dark-gray mt-4">
              Visit our office in Asokore Mampong or reach out by phone. We're ready to discuss
              your electrical and construction needs.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={24} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                <span className="font-body text-deep-navy">Asokore Mampong, Kumasi, Ghana</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={24} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body text-deep-navy">0265 889 902</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={24} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body text-deep-navy">0249 665 665</span>
              </div>
              <div className="flex items-center gap-4">
                <Clock size={24} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body text-deep-navy">Mon – Sat: 8:00 AM – 6:00 PM</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-8">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300"
                style={{ color: 'var(--deep-navy)' }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--deep-red)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--deep-navy)'
                }}
              >
                <Facebook size={28} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300"
                style={{ color: 'var(--deep-navy)' }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--deep-red)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--deep-navy)'
                }}
              >
                <Instagram size={28} />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={rightRef} className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-lg p-8 lg:p-12"
              style={{ boxShadow: '0 4px 20px rgba(10,22,40,0.04)' }}
            >
              {submitted && (
                <div
                  className="mb-6 p-4 rounded text-center font-cta"
                  style={{ backgroundColor: 'rgba(140,29,43,0.1)', color: 'var(--deep-red)' }}
                >
                  Thank you! We'll be in touch soon.
                </div>
              )}

              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className={inputClass}
                  style={{ borderBottomColor: 'var(--medium-gray)' }}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={(e) => {
                    e.target.style.borderBottomColor = 'var(--deep-red)'
                  }}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.style.borderBottomColor = 'var(--medium-gray)'
                  }}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className={inputClass}
                  style={{ borderBottomColor: 'var(--medium-gray)' }}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={(e) => {
                    e.target.style.borderBottomColor = 'var(--deep-red)'
                  }}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.style.borderBottomColor = 'var(--medium-gray)'
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className={inputClass}
                  style={{ borderBottomColor: 'var(--medium-gray)' }}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  onFocus={(e) => {
                    e.target.style.borderBottomColor = 'var(--deep-red)'
                  }}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.style.borderBottomColor = 'var(--medium-gray)'
                  }}
                />
                <select
                  className={inputClass + ' cursor-pointer'}
                  style={{ borderBottomColor: 'var(--medium-gray)' }}
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  onFocus={(e) => {
                    e.target.style.borderBottomColor = 'var(--deep-red)'
                  }}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.style.borderBottomColor = 'var(--medium-gray)'
                  }}
                >
                  <option value="">Select Service</option>
                  <option value="industrial">Industrial Wiring</option>
                  <option value="domestic">Domestic Wiring</option>
                  <option value="cctv">CCTV Installation</option>
                  <option value="ac">AC Service</option>
                  <option value="transformer">Transformer Works</option>
                  <option value="other">Other</option>
                </select>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className={inputClass + ' resize-none'}
                  style={{ borderBottomColor: 'var(--medium-gray)' }}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={(e) => {
                    e.target.style.borderBottomColor = 'var(--deep-red)'
                  }}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.style.borderBottomColor = 'var(--medium-gray)'
                  }}
                />
              </div>

              <button
                type="submit"
                className="w-full mt-8 font-cta text-white py-4 rounded transition-colors duration-300 hover:bg-[#A82335]"
                style={{ backgroundColor: 'var(--deep-red)' }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
