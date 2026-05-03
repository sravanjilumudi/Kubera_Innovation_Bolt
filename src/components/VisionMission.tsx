import { motion } from 'framer-motion'
import { Eye, Target, Zap } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

export function VisionMission() {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(106,175,41,0.08) 0%, transparent 60%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <AnimatedSection className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-gradient">Purpose</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Driven by a mission to accelerate hardware innovation globally.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Eye,
              title: 'Vision',
              description: 'To be the globally recognized partner of choice for end-to-end electronics product development — trusted by startups, SMEs, and enterprises across six continents.',
              color: 'text-green-600',
              bg: 'bg-green-50 border-green-200',
            },
            {
              icon: Target,
              title: 'Mission',
              description: 'Accelerate ideas into scalable, manufacturing-ready electronics products. We deliver zero-defect, first-time-right hardware solutions through deep technical expertise and rigorous process discipline.',
              color: 'text-green-600',
              bg: 'bg-green-50 border-green-200',
            },
            {
              icon: Zap,
              title: 'Commitment',
              description: 'Zero design re-spins — every time. We combine 20+ years of semiconductor expertise with collaborative engineering to ensure your product reaches market faster and at lower cost.',
              color: 'text-green-600',
              bg: 'bg-green-50 border-green-200',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${item.bg} border flex items-center justify-center mb-5`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
