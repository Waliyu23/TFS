import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const products = [
  { name: 'Hikvision Dome Camera', desc: '2MP indoor/outdoor dome', price: 'GHS 450', image: '/images/product-cctv-dome.jpg' },
  { name: 'Dahua DVR System', desc: '8-channel 4K recorder', price: 'GHS 1,200', image: '/images/product-dvr.jpg' },
  { name: 'NYMJ Electrical Cable', desc: '2.5mm twin & earth (100m)', price: 'GHS 380', image: '/images/product-cable.jpg' },
  { name: 'ABB Distribution Panel', desc: '12-way 3-phase board', price: 'GHS 2,800', image: '/images/product-panel.jpg' },
  { name: 'Samsung CCTV Kit', desc: '4-camera full HD system', price: 'GHS 2,100', image: '/images/product-cctv-kit.jpg' },
  { name: 'Schneider Breaker Set', desc: 'MCB 6-32A assortment', price: 'GHS 320', image: '/images/product-breaker.jpg' },
  { name: 'Hisense Split AC 1.5HP', desc: 'Inverter, wifi-enabled', price: 'GHS 3,500', image: '/images/product-ac.jpg' },
  { name: 'Transformer 50kVA', desc: 'Oil-immersed distribution', price: 'GHS 18,500', image: '/images/product-transformer.jpg' },
]

export default function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!carouselRef.current) return
    const cards = carouselRef.current.querySelectorAll('.product-card')
    gsap.fromTo(
      cards,
      { x: 80, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [])

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return
    const cardWidth = carouselRef.current.querySelector('.product-card')?.clientWidth || 300
    const gap = 24
    const scrollAmount = (cardWidth + gap) * 2
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-light-gray"
      style={{ borderTop: '1px solid var(--medium-gray)' }}
    >
      <div className="content-max-width">
        <div className="text-center mb-12 lg:mb-16">
          <span className="font-overline block mb-4" style={{ color: 'var(--deep-red)' }}>
            OUR PRODUCTS
          </span>
          <h2 className="font-h1 text-deep-navy">
            Quality Equipment<br />for Every Project
          </h2>
        </div>

        <div className="relative">
          {/* Navigation Arrows - Desktop */}
          <button
            onClick={() => scrollCarousel('left')}
            className="hidden lg:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border items-center justify-center transition-all duration-300 hover:bg-deep-red hover:border-deep-red hover:text-white"
            style={{ borderColor: 'var(--medium-gray)', backgroundColor: 'var(--pure-white)' }}
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scrollCarousel('right')}
            className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full border items-center justify-center transition-all duration-300 hover:bg-deep-red hover:border-deep-red hover:text-white"
            style={{ borderColor: 'var(--medium-gray)', backgroundColor: 'var(--pure-white)' }}
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div
                key={product.name}
                className="product-card flex-shrink-0 snap-start bg-white rounded-lg overflow-hidden transition-all duration-400 hover:shadow-xl"
                style={{
                  width: 'calc(25% - 18px)',
                  minWidth: '260px',
                  boxShadow: '0 4px 20px rgba(10,22,40,0.04)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 12px 40px rgba(10,22,40,0.1)'
                  const img = e.currentTarget.querySelector('img')
                  if (img) img.style.transform = 'scale(1.08)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 4px 20px rgba(10,22,40,0.04)'
                  const img = e.currentTarget.querySelector('img')
                  if (img) img.style.transform = 'scale(1)'
                }}
              >
                <div className="overflow-hidden" style={{ height: '200px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h4 className="font-product-name text-deep-navy">{product.name}</h4>
                  <p className="font-body text-dark-gray mt-1 text-sm truncate">
                    {product.desc}
                  </p>
                  <p className="font-price mt-3" style={{ color: 'var(--deep-red)' }}>
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/store"
            className="inline-block font-cta text-white px-10 py-4 rounded transition-colors duration-300 hover:bg-[#A82335]"
            style={{ backgroundColor: 'var(--deep-red)' }}
          >
            View All Products
          </Link>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  )
}
