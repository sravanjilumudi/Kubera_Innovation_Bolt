import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const faqs = [
  {
    q: 'What does "zero design re-spins" mean?',
    a: 'It means we deliver a working, validated PCB design on the first physical prototype. Through rigorous pre-layout SI/PI simulation, thermal analysis, and DFM checks, we eliminate the costly back-and-forth of board revisions.',
  },
  {
    q: 'How long does a typical hardware project take?',
    a: 'Project timelines vary by complexity. A simple single-board design may take 6–10 weeks from concept to prototype. Complex multi-board systems with FPGA or high-speed interfaces typically take 12–24 weeks. We provide a detailed timeline estimate during the initial consultation.',
  },
  {
    q: 'Do you support startups and small teams?',
    a: 'Absolutely. We work with early-stage startups all the way to established enterprises. Our flexible engagement model means you only pay for the expertise you need, when you need it.',
  },
  {
    q: 'What FPGA families do you support?',
    a: 'We support all major FPGA families including Xilinx/AMD (Zynq, Virtex, Kintex, Artix, UltraScale+), Intel/Altera (Cyclone, Arria, Stratix), Efinix (Titanium, Topaz, Trion), and Lattice (ECP5, CrossLink, CrossLink-NX).',
  },
  {
    q: 'Can you handle the full product lifecycle, including production?',
    a: 'Yes. Our end-to-end service covers concept through certification, fabrication, assembly, bring-up, and ongoing production support. We can also manage component sourcing and supply chain setup.',
  },
  {
    q: 'Do you offer NDA-protected engagements?',
    a: 'Yes. We sign mutual NDAs before any technical discussions. Intellectual property protection and confidentiality are fundamental to how we work with every client.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-500">Everything you need to know before we start building together.</p>
        </AnimatedSection>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className="rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
