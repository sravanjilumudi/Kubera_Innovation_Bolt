import { motion } from 'framer-motion'
import { services } from '@/data/services'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer'
import { ArrowRight, CheckCircle } from 'lucide-react'

const VISIBLE_COUNT = 6

export function Services() {
  const visible = services.slice(0, VISIBLE_COUNT)
  const remaining = services.length - VISIBLE_COUNT

  return (
    <section id="services" className="relative py-24 md:py-32 bg-gray-50 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-300 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive electronics engineering services from concept to manufacturing,
            powered by 20+ years of industry expertise.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((service) => (
            <StaggerItem key={service.id}>
              <div className="group relative p-6 rounded-2xl bg-white border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300 h-full">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-50/0 to-green-50/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center mb-4 group-hover:bg-green-100 group-hover:border-green-300 transition-all duration-300">
                    <service.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-1.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {remaining > 0 && (
          <AnimatedSection className="text-center mt-10" delay={0.3}>
            <p className="text-gray-500 text-sm mb-6">
              And {remaining} more services including fabrication, assembly, and compliance support.
            </p>
            <a href="#contact" className="btn-primary gap-2 inline-flex">
              Discuss Your Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
