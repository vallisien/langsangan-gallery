import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { playSound } from '../lib/sound'

const lines = {
  touch: [
    'Sir, please do not touch the artifacts.',
    "Ma'am, this is a gallery, not a group chat.",
    'Please keep your hands (and your hugot) to yourself.',
    'We saw that. We have cameras. (They are fake.)',
    'Sir, the memes are not for sale.',
  ],
  idle: [
    'Sir, you have been staring for a while now.',
    "Ma'am, the gallery closes soon. Joke lang. We never close.",
  ],
  dark: ['Sir, the lights are off. Flashlight lang po ang pwede.'],
  on: ['Thank you for turning the lights back on, sir.'],
  ticket: ["Welcome, sir/ma'am! Please keep your ticket."],
}

export default function Guard() {
  const [msg, setMsg] = useState(null)
  const hovers = useRef({ count: 0, last: null })
  const timer = useRef(null)
  const idle = useRef(null)

  const show = useCallback((kind) => {
    const pool = lines[kind] ?? lines.touch
    const text = pool[Math.floor(Math.random() * pool.length)]
    setMsg({ text, id: Date.now() })
    playSound('whistle')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMsg(null), 4200)
  }, [])

  useEffect(() => {
    // Poking at frames: warns every 9th different frame hovered
    const over = (e) => {
      const el = e.target.closest?.('[data-frame]')
      if (el && el !== hovers.current.last) {
        hovers.current.last = el
        hovers.current.count += 1
        if (hovers.current.count % 9 === 0) show('touch')
      } else if (!el) {
        hovers.current.last = null
      }
    }
    // Other parts of the site can call the guard: window.dispatchEvent(new CustomEvent('guard', { detail: 'dark' }))
    const call = (e) => show(e.detail)
    // 45 seconds of doing nothing
    const reset = () => {
      clearTimeout(idle.current)
      idle.current = setTimeout(() => show('idle'), 45000)
    }

    document.addEventListener('mouseover', over)
    window.addEventListener('guard', call)
    const evs = ['mousemove', 'keydown', 'scroll', 'click']
    evs.forEach((ev) => window.addEventListener(ev, reset))
    reset()

    return () => {
      document.removeEventListener('mouseover', over)
      window.removeEventListener('guard', call)
      evs.forEach((ev) => window.removeEventListener(ev, reset))
      clearTimeout(idle.current)
      clearTimeout(timer.current)
    }
  }, [show])

  return (
    <AnimatePresence>
      {msg && (
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, x: -60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          className="pointer-events-none fixed bottom-6 left-6 z-120 flex max-w-[calc(100vw-96px)] items-end gap-3"
        >
          <span className="text-5xl">💂</span>
          <p className="border-2 border-sun bg-ink px-4 py-3 text-sm text-cream shadow-xl">
            {msg.text}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
