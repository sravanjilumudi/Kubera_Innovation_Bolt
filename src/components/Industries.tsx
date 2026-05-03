import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { HeartPulse, Car, Factory, Rocket, Shield, Cpu } from 'lucide-react'

const industries = [
  { icon: HeartPulse, name: 'Healthcare', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { icon: Car, name: 'Automotive', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { icon: Factory, name: 'Industrial', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { icon: Rocket, name: 'Aerospace', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { icon: Shield, name: 'Defense', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
  { icon: Cpu, name: 'Consumer Electronics', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
]

export function Industries() {
  return (
    <section id="industries" className="relative py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-sm font-medium mb-4">
            6+ Domains
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Industries We <span className="text-gradient">Serve</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Deep expertise across high-stakes industries where reliability isn't optional.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300 cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl ${ind.bg} border flex items-center justify-center`}>
                <ind.icon className={`w-6 h-6 ${ind.color}`} />
              </div>
              <span className="text-sm font-medium text-gray-700 text-center">{ind.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
