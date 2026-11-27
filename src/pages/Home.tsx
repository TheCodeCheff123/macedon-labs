import Cta from '../components/Cta'
import Faq from '../components/Faq'
import FounderFit from '../components/FounderFit'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Pricing from '../components/Pricing'
import SeriesSpotlight from '../components/SeriesSpotlight'
import Services from '../components/Services'
import Shipped from '../components/Shipped'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <FounderFit />
      <HowItWorks />
      <Services />
      <Shipped />
      <Pricing />
      <SeriesSpotlight />
      <Testimonials />
      <Cta />
      <Faq />
    </>
  )
}
