import Navbar from './sections/Navbar.jsx'
import MobileContactBar from './components/MobileContactBar.jsx'
import Hero from './sections/Hero.jsx'
import Features from './sections/Features.jsx'
import Services from './sections/Services.jsx'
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
        <Features />
        <Services />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <MobileContactBar />
    </>
  )
}
