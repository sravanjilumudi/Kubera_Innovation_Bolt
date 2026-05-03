import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown, Phone } from 'lucide-react'

const processSteps = ['Concept', 'Design', 'Prototype', 'Testing', 'Manufacturing', 'Market']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
    }),
  }

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-950">
      {/* Animated background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950" />

        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-600/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -40, 40, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 20, -20, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 right-1/3 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"
        />

        {/* Animated circuit grid */}
        <motion.div
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #6AAF29 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Animated floating lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6AAF29" />
              <stop offset="100%" stopColor="#3d5a0f" />
            </linearGradient>
          </defs>
          <motion.line
            x1="0%"
            y1="20%"
            x2="100%"
            y2="20%"
            stroke="url(#line-grad)"
            strokeWidth="1"
            animate={{ x2: ['100%', '110%', '100%'] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.line
            x1="10%"
            y1="50%"
            x2="90%"
            y2="50%"
            stroke="url(#line-grad)"
            strokeWidth="1"
            animate={{ x1: ['10%', '0%', '10%'], x2: ['90%', '100%', '90%'] }}
            transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          />
          <motion.line
            x1="0%"
            y1="80%"
            x2="100%"
            y2="80%"
            stroke="url(#line-grad)"
            strokeWidth="1"
            animate={{ x2: ['100%', '90%', '100%'] }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          />
        </svg>
      </motion.div>

      <motion.div style={{ opacity, scale }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          20+ Years of Engineering Excellence
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          ENGINEERING THE{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
            FUTURE.
          </span>
          <br />TODAY.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          End-to-end electronics product development — from concept to manufacturing-ready hardware.
          Zero design re-spins guaranteed with 20+ years of semiconductor expertise.
        </motion.p>

        {/* Process flow */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {processSteps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-sm font-medium">
                {step}
              </span>
              {i < processSteps.length - 1 && (
                <ArrowRight className="w-4 h-4 text-green-500" />
              )}
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <a href="#contact" className="btn-primary gap-2 text-base px-8 py-3.5">
            Get Started
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:+919491844529"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg border border-gray-600 text-gray-300 font-semibold text-base hover:border-green-500 hover:text-green-400 transition-all duration-300"
          >
            <Phone className="w-4 h-4" />
            Talk to Us
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '20+', label: 'Years Experience' },
            { value: '100+', label: 'Products Delivered' },
            { value: '0', label: 'Design Re-spins' },
            { value: '6+', label: 'Industry Domains' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-green-400 transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  )
}
