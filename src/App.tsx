import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { VisionMission } from '@/components/VisionMission'
import { Services } from '@/components/Services'
import { Industries } from '@/components/Industries'
import { Products } from '@/components/Products'
import { Process } from '@/components/Process'
import { Features } from '@/components/Features'
import { Training } from '@/components/Training'
import { Testimonials } from '@/components/Testimonials'
import { FAQ } from '@/components/FAQ'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VisionMission />
        <Services />
        <Industries />
        <Products />
        <Process />
        <Features />
        <Training />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
