import { products, type Product } from '@/data/products'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer'
import { ArrowRight, Package } from 'lucide-react'

const statusStyles: Record<Product['status'], string> = {
  available: 'bg-green-50 text-green-700 border-green-200',
  'coming-soon': 'bg-green-100 text-green-800 border-green-300',
  'pre-order': 'bg-green-50 text-green-700 border-green-200',
}
const statusLabels: Record<Product['status'], string> = {
  available: 'Available Now',
  'coming-soon': 'Coming Soon',
  'pre-order': 'Pre-Order',
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col h-full rounded-2xl bg-white border border-gray-200 hover:border-green-300 hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusStyles[product.status]}`}>
          {statusLabels[product.status]}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <p className="text-xs font-medium text-green-600 uppercase tracking-wider mb-1">{product.tagline}</p>
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed flex-1">{product.description}</p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {product.specs.slice(0, 4).map((spec) => (
            <div key={spec.label} className="bg-gray-50 rounded-lg px-3 py-2">
              <p className="text-xs text-gray-400 mb-0.5">{spec.label}</p>
              <p className="text-xs font-semibold text-gray-700">{spec.value}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex gap-2 mt-auto">
          <a href={product.cta.primary.href} className="btn-primary flex-1 text-sm py-2">
            {product.cta.primary.text}
          </a>
          {product.cta.secondary && (
            <a
              href={product.cta.secondary.href}
              className="btn-secondary text-sm py-2 px-4 gap-1"
            >
              {product.cta.secondary.text}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export function Products() {
  return (
    <section id="products" className="relative py-24 md:py-32 bg-gray-50 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-300 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            Hardware Platforms
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-gradient">Products</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Production-ready hardware platforms built for performance, reliability, and rapid deployment.
          </p>
        </AnimatedSection>

        {products.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <AnimatedSection className="text-center py-20">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-500 mb-2">Products Coming Soon</h3>
            <p className="text-gray-400">We are working on exciting hardware platforms. Check back soon.</p>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
