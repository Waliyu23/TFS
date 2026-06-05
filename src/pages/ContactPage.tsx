import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin, Phone, Clock, Mail, Facebook, Instagram } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ContactPage() {
  const heroRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.reveal'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
    }

    if (formRef.current && infoRef.current) {
      gsap.fromTo(
        infoRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
      gsap.fromTo(
        formRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }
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
    <main>
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundColor: 'var(--deep-navy)',
          minHeight: '40vh',
          padding: '120px 24px 80px',
        }}
      >
        <div>
          <span className="reveal font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
            CONTACT US
          </span>
          <h1 className="reveal font-h1 text-white">Get in Touch</h1>
          <p className="reveal font-body-lg mt-6 max-w-2xl mx-auto" style={{ color: 'var(--white-70)' }}>
            Ready to start your project? Reach out for a free consultation and quote.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-light-gray">
        <div className="content-max-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Info Column */}
            <div ref={infoRef}>
              <h2 className="font-h2 text-deep-navy">Contact Information</h2>
              <p className="font-body-lg text-dark-gray mt-4">
                Visit our office or reach out by phone. We're here to help with all your electrical
                and construction needs.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4 p-5 rounded-lg bg-white">
                  <MapPin size={24} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className="font-h3 text-deep-navy" style={{ fontSize: '18px' }}>
                      Office Address
                    </h4>
                    <p className="font-body text-dark-gray mt-1">
                      Asokore Mampong, Kumasi, Ghana
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-lg bg-white">
                  <Phone size={24} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className="font-h3 text-deep-navy" style={{ fontSize: '18px' }}>
                      Phone Numbers
                    </h4>
                    <p className="font-body text-dark-gray mt-1">0265 889 902</p>
                    <p className="font-body text-dark-gray">0249 665 665</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-lg bg-white">
                  <Mail size={24} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className="font-h3 text-deep-navy" style={{ fontSize: '18px' }}>
                      Email
                    </h4>
                    <p className="font-body text-dark-gray mt-1">info@tfselectrical.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-lg bg-white">
                  <Clock size={24} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 className="font-h3 text-deep-navy" style={{ fontSize: '18px' }}>
                      Business Hours
                    </h4>
                    <p className="font-body text-dark-gray mt-1">
                      Monday – Saturday: 8:00 AM – 6:00 PM
                    </p>
                    <p className="font-body text-dark-gray">Sunday: Closed</p>
                    <p className="font-body text-dark-gray mt-1" style={{ color: 'var(--deep-red)' }}>
                      24/7 Emergency Support Available
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-8">
                <span className="font-body text-dark-gray">Follow us:</span>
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
                  <Facebook size={24} />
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
                  <Instagram size={24} />
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div ref={formRef}>
              <div className="bg-white rounded-lg p-8 lg:p-12" style={{ boxShadow: '0 4px 20px rgba(10,22,40,0.06)' }}>
                <h3 className="font-h3 text-deep-navy mb-2">Send a Message</h3>
                <p className="font-body text-dark-gray mb-6">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                {submitted && (
                  <div
                    className="mb-6 p-4 rounded text-center font-cta"
                    style={{ backgroundColor: 'rgba(140,29,43,0.1)', color: 'var(--deep-red)' }}
                  >
                    Thank you! We'll be in touch soon.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    placeholder="Your Name *"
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
                    placeholder="Email Address *"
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
                    placeholder="Phone Number *"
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
                  <button
                    type="submit"
                    className="w-full font-cta text-white py-4 rounded transition-colors duration-300 hover:bg-[#A82335]"
                    style={{ backgroundColor: 'var(--deep-red)' }}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="h-[400px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15847.084463080297!2d-1.5978!3d6.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdb9467e7c0c27b%3A0x9c97e33c2f7c26b1!2sAsokore%20Mampong%2C%20Kumasi!5e0!3m2!1sen!2sgh!4v1699900000000!5m2!1sen!2sgh"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(30%)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="TFS Office Location"
        />
      </section>
    </main>
  )
}
