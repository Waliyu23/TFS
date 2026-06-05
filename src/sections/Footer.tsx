import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const serviceLinks = [
  'Industrial Wiring',
  'Domestic Wiring',
  'CCTV Systems',
  'AC Services',
  'Transformer Works',
]

const companyLinks = [
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/store' },
  { label: 'Contact', path: '/contact' },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!footerRef.current) return
    const cols = footerRef.current.querySelectorAll('.footer-col')
    gsap.fromTo(
      cols,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <footer ref={footerRef} style={{ backgroundColor: 'var(--deep-navy)' }}>
      <div className="content-max-width pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          <div className="footer-col sm:col-span-2 lg:col-span-1">
            <span
              className="text-white font-bold text-2xl tracking-tight block"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              TFS
            </span>
            <p className="mt-4 font-body" style={{ color: 'var(--white-50)' }}>
              Electrical Engineering & Construction Company Ltd.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="font-h3 text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <Link
                    to="/services"
                    className="font-body transition-colors duration-300 hover:text-white"
                    style={{ color: 'var(--white-50)' }}
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-h3 text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body transition-colors duration-300 hover:text-white"
                    style={{ color: 'var(--white-50)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-h3 text-white mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} style={{ color: 'var(--deep-red)', flexShrink: 0, marginTop: 2 }} />
                <span className="font-body" style={{ color: 'var(--white-50)' }}>
                  Asokore Mampong, Kumasi, Ghana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body" style={{ color: 'var(--white-50)' }}>
                  0265 889 902
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body" style={{ color: 'var(--white-50)' }}>
                  0249 665 665
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} style={{ color: 'var(--deep-red)', flexShrink: 0 }} />
                <span className="font-body" style={{ color: 'var(--white-50)' }}>
                  info@tfselectrical.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid var(--white-10)' }}
        >
          <p className="font-body text-sm" style={{ color: 'var(--white-50)' }}>
            &copy; 2024 TFS Electrical Engineering & Construction Company Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-white"
              style={{ color: 'var(--white-50)' }}
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 hover:text-white"
              style={{ color: 'var(--white-50)' }}
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
