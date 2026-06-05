import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ParticleCanvas from './ParticleCanvas'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 150, suffix: '+', label: 'Projects Completed' },
  { value: 50, suffix: '+', label: 'Industrial Clients' },
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 24, suffix: '/7', label: 'Support Available' },
]

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val: value,
      duration: 2,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = Math.round(obj.val) + suffix
        }
      },
    })
  }, [value, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!contentRef.current) return
    const elements = contentRef.current.querySelectorAll('.reveal-item')
    gsap.fromTo(
      elements,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--deep-navy)', padding: '120px 0' }}
    >
      <ParticleCanvas />

      <div
        ref={contentRef}
        className="content-max-width relative text-center"
        style={{ zIndex: 1 }}
      >
        <span
          className="reveal-item font-overline block mb-4"
          style={{ color: 'var(--deep-red)' }}
        >
          OUR WORK
        </span>
        <h2 className="reveal-item font-h1 text-white">
          Projects That<br />Power Progress
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16 mt-16">
          {stats.map((stat) => (
            <div key={stat.label} className="reveal-item text-center">
              <span
                className="block font-bold text-white"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: 'clamp(48px, 6vw, 80px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-body mt-2 block" style={{ color: 'var(--white-50)' }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
