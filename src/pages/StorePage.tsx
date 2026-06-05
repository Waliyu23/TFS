import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShoppingCart, X, Plus, Minus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Product {
  id: number
  name: string
  description: string
  price: number
  priceDisplay: string
  image: string
  category: string
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  { id: 1, name: 'Hikvision Dome Camera', description: '2MP indoor/outdoor dome camera with night vision', price: 450, priceDisplay: 'GHS 450', image: '/images/product-cctv-dome.jpg', category: 'CCTV' },
  { id: 2, name: 'Dahua DVR System', description: '8-channel 4K digital video recorder', price: 1200, priceDisplay: 'GHS 1,200', image: '/images/product-dvr.jpg', category: 'CCTV' },
  { id: 3, name: 'NYMJ Electrical Cable', description: '2.5mm twin & earth cable (100m roll)', price: 380, priceDisplay: 'GHS 380', image: '/images/product-cable.jpg', category: 'Cables' },
  { id: 4, name: 'ABB Distribution Panel', description: '12-way 3-phase distribution board', price: 2800, priceDisplay: 'GHS 2,800', image: '/images/product-panel.jpg', category: 'Panels' },
  { id: 5, name: 'Samsung CCTV Kit', description: '4-camera full HD surveillance system', price: 2100, priceDisplay: 'GHS 2,100', image: '/images/product-cctv-kit.jpg', category: 'CCTV' },
  { id: 6, name: 'Schneider Breaker Set', description: 'MCB 6-32A assortment (10 pieces)', price: 320, priceDisplay: 'GHS 320', image: '/images/product-breaker.jpg', category: 'Breakers' },
  { id: 7, name: 'Hisense Split AC 1.5HP', description: 'Inverter split unit with WiFi control', price: 3500, priceDisplay: 'GHS 3,500', image: '/images/product-ac.jpg', category: 'AC' },
  { id: 8, name: 'Transformer 50kVA', description: 'Oil-immersed distribution transformer', price: 18500, priceDisplay: 'GHS 18,500', image: '/images/product-transformer.jpg', category: 'Transformers' },
]

const categories = ['All', 'CCTV', 'Cables', 'Panels', 'Breakers', 'AC', 'Transformers']

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [addedId, setAddedId] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory)

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.reveal'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out' }
      )
    }
  }, [])

  useEffect(() => {
    if (!gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.store-card')
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [activeCategory])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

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
            OUR STORE
          </span>
          <h1 className="reveal font-h1 text-white">Products</h1>
          <p className="reveal font-body-lg mt-6 max-w-2xl mx-auto" style={{ color: 'var(--white-70)' }}>
            Quality electrical equipment and accessories at competitive prices.
          </p>
        </div>
      </section>

      {/* Store Content */}
      <section className="section-padding bg-light-gray">
        <div className="content-max-width">
          {/* Category Filter + Cart */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="font-cta px-5 py-2 rounded transition-all duration-300"
                  style={{
                    backgroundColor:
                      activeCategory === cat ? 'var(--deep-red)' : 'var(--pure-white)',
                    color: activeCategory === cat ? 'var(--pure-white)' : 'var(--deep-navy)',
                    boxShadow: '0 2px 8px rgba(10,22,40,0.06)',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 font-cta px-5 py-2 rounded transition-all duration-300 hover:bg-[#A82335]"
              style={{ backgroundColor: 'var(--deep-red)', color: 'var(--pure-white)' }}
            >
              <ShoppingCart size={18} />
              Cart
              {cartCount > 0 && (
                <span
                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
                  style={{ backgroundColor: 'var(--pure-white)', color: 'var(--deep-red)' }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Product Grid */}
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="store-card bg-white rounded-lg overflow-hidden transition-all duration-400 hover:-translate-y-1"
                style={{ boxShadow: '0 4px 20px rgba(10,22,40,0.04)' }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 12px 40px rgba(10,22,40,0.1)'
                  const img = e.currentTarget.querySelector('img')
                  if (img) img.style.transform = 'scale(1.08)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 4px 20px rgba(10,22,40,0.04)'
                  const img = e.currentTarget.querySelector('img')
                  if (img) img.style.transform = 'scale(1)'
                }}
              >
                <div className="overflow-hidden" style={{ height: '220px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span
                    className="font-overline text-xs"
                    style={{ color: 'var(--deep-red)' }}
                  >
                    {product.category}
                  </span>
                  <h4 className="font-product-name text-deep-navy mt-1">{product.name}</h4>
                  <p className="font-body text-dark-gray mt-1 text-sm line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="font-price" style={{ color: 'var(--deep-red)' }}>
                      {product.priceDisplay}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="font-cta text-sm px-4 py-2 rounded transition-all duration-300"
                      style={{
                        backgroundColor:
                          addedId === product.id ? '#22c55e' : 'var(--deep-red)',
                        color: 'var(--pure-white)',
                      }}
                    >
                      {addedId === product.id ? 'Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setCartOpen(false)}
          />
          <div
            className="relative w-full max-w-md bg-white h-full overflow-y-auto flex flex-col"
            style={{ zIndex: 1 }}
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="font-h3 text-deep-navy">Your Cart</h3>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-6 space-y-4">
              {cart.length === 0 ? (
                <p className="font-body text-dark-gray text-center py-10">
                  Your cart is empty.
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 rounded-lg"
                    style={{ backgroundColor: 'var(--light-gray)' }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-product-name text-deep-navy text-sm truncate">
                        {item.name}
                      </h5>
                      <p className="font-price text-sm mt-1" style={{ color: 'var(--deep-red)' }}>
                        {item.priceDisplay}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded flex items-center justify-center border"
                          style={{ borderColor: 'var(--medium-gray)' }}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-body text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded flex items-center justify-center border"
                          style={{ borderColor: 'var(--medium-gray)' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 hover:text-red-500 transition-colors"
                      style={{ color: 'var(--dark-gray)' }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-body text-dark-gray">Total</span>
                  <span className="font-price" style={{ color: 'var(--deep-red)' }}>
                    GHS {cartTotal.toLocaleString()}
                  </span>
                </div>
                <button
                  className="w-full font-cta text-white py-4 rounded transition-colors duration-300 hover:bg-[#A82335]"
                  style={{ backgroundColor: 'var(--deep-red)' }}
                  onClick={() => {
                    alert('Thank you for your order! We will contact you shortly.')
                    setCart([])
                    setCartOpen(false)
                  }}
                >
                  Place Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
