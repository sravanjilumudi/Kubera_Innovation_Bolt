import { Cpu, Wrench, Code, LayoutGrid as Layout, Activity, Box, Factory, Truck, PlayCircle, Shield, Database, FileCode, Wifi, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  title: string
  description: string
  icon: LucideIcon
  features: string[]
}

export const services: Service[] = [
  {
    id: 'hardware-architecture',
    title: 'Hardware Architecture Development',
    icon: Cpu,
    description: 'Strategic hardware architecture planning that ensures scalability, performance, and manufacturing efficiency.',
    features: ['System-level architecture design', 'Component selection optimization', 'Risk mitigation strategies', 'Scalability planning'],
  },
  {
    id: 'schematic-design',
    title: 'Schematic Design & Review',
    icon: FileCode,
    description: 'Comprehensive schematic capture with rigorous design rule checking and peer review processes.',
    features: ['Multi-sheet schematic capture', 'Design rule verification', 'Net connectivity validation', 'Component annotation'],
  },
  {
    id: 'library-management',
    title: 'Industry-Standard Library Management',
    icon: Database,
    description: 'Centralized component library management ensuring consistency and compliance across all designs.',
    features: ['IPC-compliant footprints', 'Symbol standardization', '3D model integration', 'Part lifecycle management'],
  },
  {
    id: 'pcb-layout',
    title: 'PCB Layout Design',
    icon: Layout,
    description: 'Expert PCB layout optimized for signal integrity, manufacturability, and thermal performance.',
    features: ['Multi-layer routing', 'Impedance-controlled traces', 'EMC/EMI optimization', 'DFM compliance'],
  },
  {
    id: 'si-pi-thermal',
    title: 'Signal & Power Integrity (SI/PI) & Thermal Analysis',
    icon: Activity,
    description: 'Advanced simulation and analysis ensuring first-time-right designs with zero re-spins.',
    features: ['Pre-layout SI/PI simulation', 'Post-layout verification', 'Thermal analysis & optimization', 'Eye diagram analysis'],
  },
  {
    id: 'mechanical-design',
    title: 'Mechanical Design & Integration',
    icon: Box,
    description: 'Seamless mechanical integration ensuring fit, form, and function alignment.',
    features: ['Enclosure design', '3D CAD integration', 'Thermal management', 'Mounting solutions'],
  },
  {
    id: 'fabrication-support',
    title: 'Fabrication Support',
    icon: Factory,
    description: 'End-to-end fabrication support from prototype to production volumes.',
    features: ['Fabrication file generation', 'Vendor coordination', 'Quality assurance', 'Process optimization'],
  },
  {
    id: 'component-sourcing',
    title: 'Component Sourcing & Supply Chain',
    icon: Truck,
    description: 'Strategic component sourcing with supply chain risk mitigation.',
    features: ['Multi-source qualification', 'Cost optimization', 'Lead time management', 'Obsolescence planning'],
  },
  {
    id: 'pcb-assembly',
    title: 'PCB Assembly & Production Support',
    icon: Wrench,
    description: 'Comprehensive assembly support ensuring quality and reliability.',
    features: ['Assembly file preparation', 'Pick & place optimization', 'Test fixture design', 'Production line support'],
  },
  {
    id: 'pcb-bringup',
    title: 'PCB Bring-Up & Validation',
    icon: PlayCircle,
    description: 'Systematic board bring-up and validation ensuring design intent is met.',
    features: ['Power sequencing validation', 'Functional testing', 'Performance benchmarking', 'Debug & troubleshooting'],
  },
  {
    id: 'compliance-certification',
    title: 'Industry Compliance & Certification',
    icon: Shield,
    description: 'Navigate regulatory requirements with expert compliance support.',
    features: ['CE/FCC pre-compliance', 'Medical device standards', 'Automotive certifications', 'Environmental compliance'],
  },
  {
    id: 'embedded-firmware-iot',
    title: 'Embedded Firmware & IoT Development',
    icon: Wifi,
    description: 'End-to-end firmware development and IoT solutions from sensor to cloud.',
    features: ['Bare-metal & RTOS development', 'IoT protocol implementation', 'Cloud connectivity integration', 'OTA update systems'],
  },
  {
    id: 'custom-product-development',
    title: 'Customised Product Development',
    icon: Settings,
    description: 'Complete product development from concept to production-ready solutions.',
    features: ['End-to-end product design', 'Prototype development', 'Production transfer support', 'Lifecycle management'],
  },
  {
    id: 'fpga-design',
    title: 'FPGA Design & Verification',
    icon: Code,
    description: 'Complete FPGA design services from RTL coding to timing closure and verification.',
    features: ['RTL design (Verilog/VHDL)', 'IP core integration', 'Timing closure', 'Formal verification'],
  },
]
