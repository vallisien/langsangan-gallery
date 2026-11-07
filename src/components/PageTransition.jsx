import { motion } from 'framer-motion'
import { playSound } from '../lib/sound'

const ease = [0.76, 0, 0.24, 1]

// Three colored curtains sweep across the screen between pages (with a whoosh)
const layers = [
  { color: 'bg-ink', z: 'z-102', enter: 0, exit: 0.16 },
  { color: 'bg-crimson', z: 'z-101', enter: 0.08, exit: 0.08 },
  { color: 'bg-sun', z: 'z-100', enter: 0.16, exit: 0 },
]

export default function PageTransition({ children }) {
  return (
    <>
      {children}
      {layers.map((l, i) => (
        <motion.div
          key={l.color}
          className={`pointer-events-none fixed inset-0 ${l.z} ${l.color}`}
          initial={{ scaleY: 1, originY: 0 }}
          animate={{
            scaleY: 0,
            originY: 0,
            transition: { duration: 0.7, ease, delay: 0.1 + l.enter },
          }}
          exit={{
            scaleY: 1,
            originY: 1,
            transition: { duration: 0.5, ease, delay: l.exit },
          }}
          onAnimationStart={i === 0 ? (def) => playSound(def?.scaleY === 1 ? 'whoosh' : 'reveal') : undefined}
        />
      ))}
    </>
  )
}