import { getSiteContent } from '@/lib/content'
import NavBar from '@/components/NavBar'
import HeroSection from '@/components/HeroSection'
import CadreSection from '@/components/CadreSection'
import CuisineSection from '@/components/CuisineSection'
import TerrasseSection from '@/components/TerrasseSection'
import LocationSection from '@/components/LocationSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'

export const revalidate = 60

export default async function Home() {
  const content = await getSiteContent()

  return (
    <>
      <ScrollReveal />
      <NavBar />
      <main>
        <HeroSection content={content} />
        <CadreSection content={content} />
        <CuisineSection content={content} />
        <TerrasseSection content={content} />
        <LocationSection content={content} />
        <ContactSection content={content} />
      </main>
      <Footer content={content} />
    </>
  )
}
