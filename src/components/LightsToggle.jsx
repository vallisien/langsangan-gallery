import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'

// "After Dark" mode overlay — the button lives in Navbar
export default function LightsToggle({ dark }) {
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

  return (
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
  )
}
