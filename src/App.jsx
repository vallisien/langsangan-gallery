import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import Intro from './components/Intro'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import Guard from './components/Guard'
import LightsToggle from './components/LightsToggle'
import BgMusic from './components/BgMusic'
import Home from './pages/Home'
import Wing from './pages/Wing'
import Artifact from './pages/Artifact'
import About from './pages/About'
import Guestbook from './pages/Guestbook'
import Tour from './pages/Tour'
import Timeline from './pages/Timeline'
import Ticket from './pages/Ticket'
import Quiz from './pages/Quiz'
import { introState } from './lib/intro'

const page = (el) => <PageTransition>{el}</PageTransition>

// Don't scroll to top when navigating back to a wing — Wing.jsx handles scroll restoration
function useScrollReset() {
  const location = useLocation()
  useEffect(() => {
    if (!location.pathname.startsWith('/wing/')) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])
}

function ScrollReset() {
  useScrollReset()
  return null
}

export default function App() {
  const location = useLocation()
  const [entered, setEntered] = useState(introState.played)
  const [dark, setDark] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <Intro onEnter={() => setEntered(true)} />
      <BgMusic started={entered} />
      <ScrollProgress />
      <CustomCursor />
      <Guard />
      <LightsToggle dark={dark} />
      <Navbar dark={dark} setDark={setDark} />
      <ScrollReset />

      <main className="flex-1">
        {/* Pages only mount after the visitor enters the gallery */}
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => {}}>
          {entered && (
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={page(<Home />)} />
              <Route path="/wing/:slug" element={page(<Wing />)} />
              <Route path="/artifact/:id" element={page(<Artifact />)} />
              <Route path="/tour" element={page(<Tour />)} />
              <Route path="/timeline" element={page(<Timeline />)} />
              <Route path="/quiz" element={page(<Quiz />)} />
              <Route path="/ticket" element={page(<Ticket />)} />
              <Route path="/guestbook" element={page(<Guestbook />)} />
              <Route path="/about" element={page(<About />)} />
              <Route
                path="*"
                element={page(
                  <div className="mx-auto max-w-3xl px-5 py-24 text-center">
                    <h1 className="font-display text-5xl font-black">Room not found</h1>
                    <p className="mt-4 text-ink/60">
                      Wet floor! This part of the gallery is under renovation.
                    </p>
                    <Link to="/" className="mt-6 inline-block text-crimson underline">
                      Back to the lobby
                    </Link>
                  </div>,
                )}
              />
            </Routes>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-ink/10 bg-ink py-6 text-center text-cream/60">
        <p className="px-4 text-[9px] uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.25em]">
          Lansangan Gallery · Museo ng Meme · A Digital Interface Design Project
        </p>
      </footer>
    </div>
  )
}
