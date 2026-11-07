import { motion, useScroll, useSpring } from 'framer-motion'

// Thin flag-colored bar that fills as you scroll
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-150 h-1 origin-left bg-linear-to-r from-crimson via-sun to-flagblue"
    />
  )
}