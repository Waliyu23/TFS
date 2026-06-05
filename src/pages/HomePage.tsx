import HeroSection from '../sections/HeroSection'
import ServicesSection from '../sections/ServicesSection'
import ProductsSection from '../sections/ProductsSection'
import ProjectsSection from '../sections/ProjectsSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import CTASection from '../sections/CTASection'
import ContactSection from '../sections/ContactSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <ProductsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
    </main>
  )
}
