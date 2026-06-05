import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/store' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const lastScrollY = useRef(0)
  const headerRef = useRef<HTMLElement>(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setScrolled(currentY > window.innerHeight * 0.8)
      if (currentY > lastScrollY.current + 100 && currentY > 200) {
        setHidden(true)
      } else if (currentY < lastScrollY.current - 50) {
        setHidden(false)
      }
      lastScrollY.current = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.1 }
      )
    }
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (path: string) => location.pathname === path

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-400"
        style={{
          backgroundColor: scrolled ? 'var(--navy-90)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          transform: hidden && !mobileOpen ? 'translateY(-100%)' : 'translateY(0)',
        }}
      >
        <div className="content-max-width w-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span
              className="text-white font-bold text-xl tracking-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              TFS
            </span>
            <span
              className="hidden sm:block h-[1px] w-[60px] lg:w-[80px]"
              style={{ backgroundColor: 'var(--white-10)' }}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-nav transition-colors duration-300 relative py-2"
                style={{
                  color: isActive(link.path) ? 'var(--pure-white)' : 'var(--white-70)',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = 'var(--pure-white)'
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.path)) {
                    (e.target as HTMLElement).style.color = 'var(--white-70)'
                  }
                }}
              >
                {link.label}
                {isActive(link.path) && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: 'var(--deep-red)' }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: 'var(--pure-white)',
                transform: mobileOpen ? 'rotate(45deg) translateY(5px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: 'var(--pure-white)',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-[2px] transition-all duration-300"
              style={{
                backgroundColor: 'var(--pure-white)',
                transform: mobileOpen ? 'rotate(-45deg) translateY(-5px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
          style={{ backgroundColor: 'var(--deep-navy)' }}
        >
          {navLinks.map((link, i) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-h2 text-white transition-all duration-400"
              style={{
                animationDelay: `${i * 0.1}s`,
                animation: 'fadeInUp 0.4s ease-out forwards',
                opacity: 0,
              }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}
