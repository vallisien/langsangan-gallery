import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { playSound } from '../lib/sound'

// "After Dark" mode: the gallery goes dark and only a flashlight around the cursor shows the art
export default function LightsToggle({ dark, setDark }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!dark) return
    const move = (e) => {
      ref.current?.style.setProperty('--mx', `${e.clientX}px`)
      ref.current?.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [dark])

  const toggle = () => {
    const next = !dark
    setDark(next)
    playSound(next ? 'lightsOff' : 'lightsOn')
    window.dispatchEvent(new CustomEvent('guard', { detail: next ? 'dark' : 'on' }))
  }

  return (
    <>
      <AnimatePresence>
        {dark && (
          <motion.div
            key="dark"
            ref={ref}
            className="pointer-events-none fixed inset-0 z-55"
            style={{
              '--mx': '50vw',
              '--my': '40vh',
              background:
                'radial-gradient(circle 180px at var(--mx) var(--my), rgba(0,0,0,0) 0%, rgba(0,0,0,0) 35%, rgba(4,4,12,0.97) 100%)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.2, 1, 0.5, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          />
        )}
      </AnimatePresence>

      <button
        onClick={toggle}
        className="fixed bottom-24 right-6 z-60 flex items-center gap-2 rounded-full border border-sun bg-ink px-4 py-3 text-xs uppercase tracking-widest text-cream shadow-xl transition hover:bg-crimson sm:bottom-6"
      >
        {dark ? <Sun size={16} className="text-sun" /> : <Moon size={16} className="text-sun" />}
        <span className="hidden sm:inline">{dark ? 'Lights on' : 'After dark'}</span>
      </button>
    </>
  )
}
