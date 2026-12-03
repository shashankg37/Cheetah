import { Suspense, lazy, useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/Header'
import LandingHero from './components/LandingHero'
import BirthdayTitle from './components/BirthdayTitle'
import BirthdayWish from './components/BirthdayWish'
import SunflowerCakeSection from './components/SunflowerCakeSection'
import Footer from './components/Footer'
import MitochondriaGateway from './components/MitochondriaGateway'
import './App.css'
import AdventurePage from './components/AdventurePage'
import HallOfFamePage from './components/HallOfFamePage'
import FinalOnePage from './components/FinalOnePage'

const GalaxyBackground = lazy(() => import('./components/GalaxyBackground'))

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)
  const [welcomeAccepted, setWelcomeAccepted] = useState(false)

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (path) => {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <main className="app-shell">
      <Suspense fallback={<div className="cosmic-bg" aria-hidden="true" />}>
        <GalaxyBackground showMitochondria={currentPath === '/' && welcomeAccepted} />
      </Suspense>
      {currentPath === '/' && !welcomeAccepted ? (
        <MitochondriaGateway onProceed={() => setWelcomeAccepted(true)} />
      ) : currentPath === '/hall-of-fame' ? (
        <HallOfFamePage onNext={() => navigate('/final-one')} />
      ) : currentPath === '/final-one' ? (
        <FinalOnePage />
      ) : currentPath === '/adventure' ? (
        <AdventurePage onComplete={(answers) => {
          window.history.replaceState({ ...window.history.state, hallOfFameNames: answers }, '', '/hall-of-fame')
          setCurrentPath('/hall-of-fame')
          window.scrollTo({ top: 0, behavior: 'instant' })
        }} />
      ) : (
        <>
          <Header />
          <LandingHero />
          <BirthdayTitle />
          <BirthdayWish />
          <SunflowerCakeSection onCardClose={() => navigate('/adventure')} />
          <Footer />
        </>
      )}
      <Analytics />
    </main>
  )
}

export default App
