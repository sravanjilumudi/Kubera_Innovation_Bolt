export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  image: string
  status: 'available' | 'coming-soon' | 'pre-order'
  category: 'development-kit' | 'module' | 'tool'
  specs: ProductSpec[]
  features: string[]
  cta: {
    primary: { text: string; href: string }
    secondary?: { text: string; href: string }
  }
}

export const products: Product[] = [
  {
    id: 'zynq-ultrascale-ai',
    slug: 'zynq-ultrascale-ai-accelerator',
    name: 'Zynq UltraScale+ MPSoC Based AI Accelerator',
    tagline: 'Edge AI at Scale',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'available',
    category: 'development-kit',
    description: 'High-performance AI accelerator platform featuring dual/quad ARM Cortex-A53 cores combined with UltraScale+ FPGA fabric for low-latency AI inference at the edge.',
    specs: [
      { label: 'Processor', value: 'Dual/Quad ARM Cortex-A53' },
      { label: 'FPGA', value: 'UltraScale+ Fabric' },
      { label: 'PCIe', value: 'Gen3/Gen4 (x1/x4/x8 lanes)' },
      { label: 'Ethernet', value: '10G / 100G Optional' },
    ],
    features: ['Low-latency AI inference at the edge', 'Vision, robotics & signal processing', 'MIPI-CSI/DSI camera & display support', 'High-speed serial transceivers'],
    cta: { primary: { text: 'Request Quote', href: '#contact' }, secondary: { text: 'Learn More', href: '#contact' } },
  },
  {
    id: 'esp32-smartwatch',
    slug: 'esp32-smartwatch',
    name: 'ESP32-S3 Based Smart Watch',
    tagline: 'Complete Health Monitoring',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'available',
    category: 'module',
    description: 'Feature-rich smartwatch platform with heart rate, SpO2, ECG, sleep tracking, step counting, BLE and Wi-Fi connectivity.',
    specs: [
      { label: 'Health Sensors', value: 'HR, SpO2, ECG' },
      { label: 'Connectivity', value: 'BLE, WiFi' },
      { label: 'Tracking', value: 'Sleep, Steps, Activity' },
      { label: 'Sync', value: 'Cloud & Smartphone' },
    ],
    features: ['Heart rate & SpO2 monitoring', 'ECG and sleep tracking', 'Step counting & activity tracking', 'Bluetooth/BLE smartphone connectivity'],
    cta: { primary: { text: 'Request Quote', href: '#contact' }, secondary: { text: 'Learn More', href: '#contact' } },
  },
  {
    id: 'stm32-touchscreen',
    slug: 'stm32-touchscreen-module',
    name: 'STM32 Based Touch Screen Module',
    tagline: 'Industrial-Grade HMI',
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'available',
    category: 'module',
    description: 'High-resolution capacitive touch screen module with integrated STM32 MCU. Full HD (1920x1080), -40C to +85C, gesture recognition, TouchGFX support.',
    specs: [
      { label: 'Resolution', value: 'Full HD (1920x1080)' },
      { label: 'Touch', value: 'Capacitive Multi-touch' },
      { label: 'MCU', value: 'STM32 Integrated' },
      { label: 'Interfaces', value: 'SPI, I2C, UART, CAN' },
    ],
    features: ['Gesture recognition', 'TouchGFX or custom HMI', 'Industrial temperature range', 'Sunlight readable option'],
    cta: { primary: { text: 'Request Quote', href: '#contact' }, secondary: { text: 'Learn More', href: '#contact' } },
  },
  {
    id: 'custom-fpga-platforms',
    slug: 'custom-fpga-platforms',
    name: 'Customized FPGA Based Hardware Platforms',
    tagline: 'Tailored FPGA Solutions',
    image: 'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800',
    status: 'available',
    category: 'development-kit',
    description: 'Custom FPGA hardware platforms using Xilinx Zynq UltraScale+, Efinix Titanium/Topaz/Trion, and Lattice CrossLink/CrossLink-NX.',
    specs: [
      { label: 'Xilinx', value: 'Zynq UltraScale+' },
      { label: 'Efinix', value: 'Titanium, Topaz, Trion' },
      { label: 'Lattice', value: 'CrossLink, CrossLink-NX' },
      { label: 'Design', value: 'Full Custom' },
    ],
    features: ['Application-specific optimization', 'Custom IP core integration', 'Full documentation package', 'Production-ready design'],
    cta: { primary: { text: 'Discuss Requirements', href: '#contact' }, secondary: { text: 'Learn More', href: '#contact' } },
  },
]

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
