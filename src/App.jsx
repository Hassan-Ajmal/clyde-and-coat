import Navbar from './sections/Navbar.jsx'
import MobileContactBar from './components/MobileContactBar.jsx'
import FloatingDock from './components/FloatingDock.jsx'
import Hero from './sections/Hero.jsx'
import PhotoMarquee from './sections/PhotoMarquee.jsx'
import BentoServices from './sections/BentoServices.jsx'
import AboutSection from './sections/AboutSection.jsx'
import SpacesSection from './sections/SpacesSection.jsx'
import ProcessSection from './sections/ProcessSection.jsx'
import WhyChooseUs from './sections/WhyChooseUs.jsx'
import RecentWorkSection from './sections/RecentWorkSection.jsx'
import Pricing from './sections/Pricing.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Faq from './sections/Faq.jsx'
import Cta from './sections/Cta.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

/*
  Page = stack of sections. To reorder/remove for a client,
  edit this list only. New section? Add it in src/sections/,
  put its copy in src/content.js, drop it in here.
*/
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhotoMarquee />
        <BentoServices />
        <AboutSection />
        <SpacesSection />
        <ProcessSection />
        <WhyChooseUs />
        <RecentWorkSection />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <FloatingDock />
      <MobileContactBar />
    </>
  )
}
