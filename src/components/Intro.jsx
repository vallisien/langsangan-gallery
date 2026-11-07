import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { introState } from '../lib/intro'
import { initAudio, playSound } from '../lib/sound'

const ease = [0.76, 0, 0.24, 1]

const word = (text, className, startDelay) => (
  <div className={`flex overflow-hidden pb-4 ${className}`}>
    {text.split('').map((ch, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, delay: startDelay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        {ch}
      </motion.span>
    ))}
  </div>
)

// Gallery doors. The visitor clicks to enter, which also unlocks browser audio.
export default function Intro({ onEnter }) {
  const [show, setShow] = useState(!introState.played)

  useEffect(() => {
    if (!show) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [show])

  const enter = () => {
    initAudio()
    playSound('door')
    introState.played = true
    introState.justEntered = true
    setShow(false)
    onEnter()
  }

  return (
    <AnimatePresence>
      {show && [
        <motion.div
          key="left"
          className="fixed inset-y-0 left-0 z-300 w-1/2 bg-ink"
          exit={{ x: '-100%' }}
          transition={{ duration: 0.9, ease }}
        />,
        <motion.div
          key="right"
          className="fixed inset-y-0 right-0 z-300 w-1/2 bg-ink"
          exit={{ x: '100%' }}
          transition={{ duration: 0.9, ease }}
        />,
        <motion.div
          key="text"
          className="pointer-events-none fixed inset-0 z-310 flex flex-col items-center justify-center px-5 text-center"
          exit={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo + title side by side on sm+, stacked on mobile */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-6">
            <motion.img
              src="/Lansangan Gallery_Logo.png"
              alt="Lansangan Gallery"
              className="h-38 w-38 shrink-0 sm:h-40 sm:w-40 md:h-56 md:w-56"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="text-center sm:text-left">
              {word('LANSANGAN', 'font-display text-4xl font-black text-cream sm:text-8xl justify-center sm:justify-start', 0.2)}
              {word('GALLERY', 'font-display text-4xl font-black italic text-sun sm:text-8xl justify-center sm:justify-start', 0.65)}
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="mt-5 text-xs uppercase tracking-[0.5em] text-cream/60"
          >
            Museo ng Meme
          </motion.p>
          <motion.div
            className="mt-8 h-0.5 w-48 origin-left bg-linear-to-r from-crimson via-sun to-flagblue"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="pointer-events-auto mt-10 flex flex-wrap justify-center gap-3"
          >
            <button
              onClick={enter}
              className="bg-sun px-6 py-3 text-sm uppercase tracking-widest text-ink transition hover:bg-cream"
            >
              Enter
            </button>
          </motion.div>
        </motion.div>,
      ]}
    </AnimatePresence>
  )
}