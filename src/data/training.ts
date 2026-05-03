import { Cpu, Code, CircuitBoard, Wifi } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface TrainingCourse {
  id: string
  title: string
  description: string
  duration: string
  level: 'beginner' | 'intermediate' | 'advanced'
  format: ('online' | 'in-person' | 'hybrid')[]
  topics: string[]
  icon: LucideIcon
}

export const trainingCourses: TrainingCourse[] = [
  {
    id: 'fpga-fundamentals',
    title: 'FPGA Design Fundamentals',
    duration: '40 hours',
    level: 'beginner',
    format: ['online', 'in-person'],
    icon: Cpu,
    description: 'Master the fundamentals of FPGA architecture, Verilog/VHDL programming, and digital design principles.',
    topics: ['FPGA Architecture', 'Verilog HDL', 'Synthesis & Timing', 'Testbench Development'],
  },
  {
    id: 'embedded-systems',
    title: 'Embedded Systems Bootcamp',
    duration: '60 hours',
    level: 'intermediate',
    format: ['online', 'hybrid'],
    icon: CircuitBoard,
    description: 'Build robust embedded systems with ARM Cortex microcontrollers, RTOS, and peripheral interfaces.',
    topics: ['ARM Architecture', 'RTOS Concepts', 'Driver Development', 'Power Management'],
  },
  {
    id: 'pcb-design',
    title: 'PCB Design Masterclass',
    duration: '32 hours',
    level: 'intermediate',
    format: ['online', 'in-person'],
    icon: CircuitBoard,
    description: 'Design production-ready PCBs with industry best practices for signal integrity and manufacturing.',
    topics: ['Schematic Capture', 'Layout Techniques', 'Signal Integrity', 'DFM Guidelines'],
  },
  {
    id: 'firmware-best-practices',
    title: 'Firmware Best Practices',
    duration: '24 hours',
    level: 'advanced',
    format: ['online'],
    icon: Code,
    description: 'Write maintainable, testable, and secure firmware code following industry standards.',
    topics: ['Code Architecture', 'Unit Testing', 'Security', 'OTA Updates'],
  },
  {
    id: 'iot-masterclass',
    title: 'IoT Masterclass',
    duration: '48 hours',
    level: 'intermediate',
    format: ['online', 'hybrid'],
    icon: Wifi,
    description: 'Build end-to-end IoT solutions from sensors to cloud. Connectivity protocols, edge computing, and secure data pipelines.',
    topics: ['MQTT & CoAP', 'Edge Computing', 'Cloud Integration', 'IoT Security'],
  },
]

export interface FormatOption {
  id: 'online' | 'in-person' | 'hybrid'
  label: string
  description: string
}

export const formatOptions: FormatOption[] = [
  { id: 'online', label: 'Online', description: 'Self-paced with live Q&A sessions' },
  { id: 'in-person', label: 'In-Person', description: 'Hands-on workshops at our lab' },
  { id: 'hybrid', label: 'Hybrid', description: 'Combination of online and in-person' },
]

export const levelColors = {
  beginner: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  intermediate: 'bg-amber-50 text-amber-700 border border-amber-200',
  advanced: 'bg-red-50 text-red-700 border border-red-200',
}
