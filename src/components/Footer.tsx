import { Linkedin, Mail } from 'lucide-react'

const footerLinks = {
  services: [
    { name: 'Hardware Architecture', href: '#services' },
    { name: 'PCB Layout Design', href: '#services' },
    { name: 'SI/PI Analysis', href: '#services' },
    { name: 'Compliance & Certification', href: '#services' },
    { name: 'FPGA Design', href: '#services' },
    { name: 'Embedded Firmware', href: '#services' },
  ],
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Training', href: '#training' },
    { name: 'Products', href: '#products' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ],
  resources: [
    { name: 'Insights', href: '#' },
    { name: 'Case Studies', href: '#' },
    { name: 'Support', href: '#contact' },
  ],
}

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/company/kuberaio.com' },
  { name: 'Email', icon: Mail, href: 'mailto:info@kuberaio.com' },
]

export function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-3 mb-4">
              <img src="/kubera-logo.png" alt="Kubera Innovations" className="w-8 h-8 object-contain" />
              <span className="font-bold text-white text-lg">
                Kubera <span className="text-green-500">Innovations</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed mb-5">
              End-to-end electronics product development. 20+ years of semiconductor expertise.
              Zero design re-spins guaranteed.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-green-700 flex items-center justify-center transition-colors"
                >
                  <s.icon className="w-4 h-4 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm hover:text-green-400 transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm hover:text-green-400 transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources + Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.resources.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-sm hover:text-green-400 transition-colors">{l.name}</a>
                </li>
              ))}
            </ul>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Contact</h4>
            <div className="space-y-1.5 text-sm">
              <p>info@kuberaio.com</p>
              <p>+91 94918 44529</p>
              <p>Chennai, India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>&copy; {new Date().getFullYear()} Kubera Innovations. All rights reserved.</p>
          <p>Built for excellence in electronics engineering.</p>
        </div>
      </div>
    </footer>
  )
}
