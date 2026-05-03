import { motion } from 'framer-motion'
import { processSteps } from '@/data/features'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Search, Pencil, Cpu, CheckCircle, Factory, Rocket, ArrowRight } from 'lucide-react'

const stepIcons = [Search, Pencil, Cpu, CheckCircle, Factory, Rocket]

export function Process() {
  return (
    <section id="process" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How We <span className="text-gradient">Work</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A proven six-stage process that consistently delivers first-time-right results.
          </p>
        </AnimatedSection>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-green-200 via-green-400 to-green-200" />
          <div className="grid grid-cols-6 gap-4">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i]
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative z-10 w-14 h-14 rounded-full bg-white border-2 border-green-400 flex items-center justify-center mb-4 shadow-md">
                    <Icon className="w-6 h-6 text-green-600" />
                    <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="lg:hidden relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-200 via-green-400 to-green-200" />
          <div className="space-y-8">
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i]
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="flex gap-6 pl-2"
                >
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-green-400 flex items-center justify-center shadow-md">
                    <Icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="pt-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-green-600">Step {step.step}</span>
                      <h3 className="font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <AnimatedSection className="text-center mt-16" delay={0.4}>
          <a href="#contact" className="btn-primary gap-2 inline-flex">
            Start Your Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
