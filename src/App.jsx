import { useEffect, useRef } from 'react'
import Navbar from './sections/Navbar.jsx'
import MobileContactBar from './components/MobileContactBar.jsx'
import FloatingDock from './components/FloatingDock.jsx'
import IntroCurtain from './components/IntroCurtain.jsx'
import Hero from './sections/Hero.jsx'
import PhotoMarquee from './sections/PhotoMarquee.jsx'
import BentoServices from './sections/BentoServices.jsx'
import AboutSection from './sections/AboutSection.jsx'
import SpacesSection from './sections/SpacesSection.jsx'
import ProcessSection from './sections/ProcessSection.jsx'
import WhyChooseUs from './sections/WhyChooseUs.jsx'
import RecentWorkSection from './sections/RecentWorkSection.jsx'
import AreasFaqSection from './sections/AreasFaqSection.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import { useHashRoute } from './lib/router.js'
import { services, areas } from './content.js'
import { HomePage } from './pages/HomePage.jsx'
import { ServicesPage } from './pages/ServicesPage.jsx'
import { ServiceDetailPage } from './pages/ServiceDetailPage.jsx'
import { AreasPage } from './pages/AreasPage.jsx'
import { AreaDetailPage } from './pages/AreaDetailPage.jsx'
import { WorkPage } from './pages/WorkPage.jsx'
import { FaqPage } from './pages/FaqPage.jsx'
import { ContactPage } from './pages/ContactPage.jsx'
import { NotFound } from './pages/pageUtils.jsx'

function RouteView({ route }) {
  if (route.type === 'home') return <HomePage><Hero /><PhotoMarquee /><BentoServices /><AboutSection /><SpacesSection /><ProcessSection /><WhyChooseUs /><RecentWorkSection /><AreasFaqSection /><Contact /></HomePage>
  if (route.type === 'services') return <ServicesPage />
  if (route.type === 'service') {
    const service = services.items.find((item) => item.slug === route.slug)
    return service ? <ServiceDetailPage service={service} /> : <NotFound />
  }
  if (route.type === 'areas') return <AreasPage />
  if (route.type === 'area') {
    const area = areas.items.find((item) => item.slug === route.slug)
    return area ? <AreaDetailPage area={area} /> : <NotFound />
  }
  if (route.type === 'work') return <WorkPage />
  if (route.type === 'faq') return <FaqPage />
  if (route.type === 'contact') return <ContactPage><Contact /></ContactPage>
  return <NotFound />
}

export default function App() {
  const route = useHashRoute()
  const routeKey = `${route.type}:${route.slug || ''}`
  const previousRouteKey = useRef(routeKey)

  useEffect(() => {
    if (previousRouteKey.current === routeKey) return
    previousRouteKey.current = routeKey

    const target = route.section
      ? document.getElementById(route.section)
      : document.querySelector('#main-content h1')
    if (target && !target.hasAttribute('tabindex') && !target.matches('a, button, input, select, textarea')) {
      target.setAttribute('tabindex', '-1')
    }
    target?.focus({ preventScroll: true })
  }, [routeKey, route.section])

  return <><IntroCurtain /><Navbar /><main id="main-content" tabIndex={-1} className="overflow-x-clip"><RouteView route={route} /></main><Footer /><FloatingDock /><MobileContactBar /></>
}

