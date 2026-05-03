import { trainingCourses, formatOptions, levelColors } from '@/data/training'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/StaggerContainer'
import { Clock, Monitor, Building, Users, ArrowRight } from 'lucide-react'

const formatIcons = {
  online: Monitor,
  'in-person': Building,
  hybrid: Users,
}

export function Training() {
  return (
    <section id="training" className="relative py-24 md:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-300 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            Upskill
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Training <span className="text-gradient">Programs</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Industry-ready courses designed to bridge the gap between academic knowledge
            and real-world engineering practice.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {trainingCourses.map((course) => (
            <StaggerItem key={course.id}>
              <div className="group flex flex-col h-full p-6 rounded-2xl bg-white border border-gray-200 hover:border-green-300 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                    <course.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${levelColors[course.level]}`}>
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 text-lg mb-2">{course.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">{course.description}</p>

                <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-4">
                  <Clock className="w-4 h-4 text-gray-400" />
                  {course.duration}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {course.topics.slice(0, 3).map((topic) => (
                    <span key={topic} className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">
                      {topic}
                    </span>
                  ))}
                  {course.topics.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-500">
                      +{course.topics.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex gap-1.5">
                  {course.format.map((f) => {
                    const Icon = formatIcons[f]
                    return (
                      <span key={f} className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-50 border border-green-200 text-green-700">
                        <Icon className="w-3 h-3" />
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                      </span>
                    )
                  })}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Flexible Learning section */}
        <AnimatedSection className="rounded-2xl bg-gray-50 border border-gray-200 p-8 mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Flexible Learning Options</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {formatOptions.map((opt) => {
              const Icon = formatIcons[opt.id]
              return (
                <div key={opt.id} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-200">
                  <div className="w-10 h-10 rounded-lg bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-0.5">{opt.label}</p>
                    <p className="text-sm text-gray-500">{opt.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center" delay={0.3}>
          <a href="#contact" className="btn-primary gap-2 inline-flex">
            Request Custom Training
            <ArrowRight className="w-4 h-4" />
          </a>
        </AnimatedSection>
      </div>
    </section>
  )
}
