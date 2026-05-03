import { stats } from '@/data/features'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer'
import { Quote } from 'lucide-react'

const clients = [
  {
    id: 'seloriz',
    company: 'Seloriz',
    contact: 'Muttanna K',
    role: 'Founder',
    initials: 'MK',
    quote: 'Kubera Innovations delivered exceptional hardware solutions that exceeded our expectations. Their zero re-spin approach saved us months of development time and significant costs.',
  },
  {
    id: 'semicongate',
    company: 'Semicongate',
    contact: 'Technical Team',
    role: 'Engineering Partner',
    initials: 'SC',
    quote: 'Working with Kubera Innovations has been transformative for our development cycle. Their deep expertise and meticulous attention to signal integrity has been invaluable.',
  },
  {
    id: 'qbnox',
    company: 'Qbnox Systems',
    contact: 'Ugen',
    role: 'Director',
    initials: 'QS',
    quote: 'The team at Kubera Innovations combines deep technical knowledge with a collaborative approach. They delivered a production-ready FPGA platform on time and under budget.',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(106,175,41,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(106,175,41,0.2) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.id} delay={i * 0.1} className="text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-4">
            Client Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Trusted By <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Industry Leaders</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Delivering excellence across Healthcare, Automotive, Industrial, Aerospace, Defense, and Consumer Electronics.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clients.map((client) => (
            <StaggerItem key={client.id}>
              <div className="relative p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-green-700 transition-all duration-300 h-full">
                <Quote className="w-8 h-8 text-green-600/40 mb-4" />
                <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">&ldquo;{client.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {client.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{client.contact}</p>
                    <p className="text-xs text-gray-400">{client.role} — {client.company}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
