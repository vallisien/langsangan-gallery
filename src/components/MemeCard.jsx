import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useMotionTemplate, useSpring, useTransform } from 'framer-motion'
import MemeFrame from './MemeFrame'
import { getWing } from '../data/memes'
import { playSound } from '../lib/sound'

export default function MemeCard({ meme, index = 0 }) {
  const wing = getWing(meme.wing)
  const ref = useRef(null)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 200, damping: 18 })
  const gx = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])
  const gy = useTransform(my, [-0.5, 0.5], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.5), transparent 55%)`

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
    >
      <Link to={`/artifact/${meme.id}`} className="group block" onMouseEnter={() => playSound('hover')}>
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          whileHover={{ scale: 1.04 }}
        >
          <div className="relative">
            <MemeFrame meme={meme} />
            <motion.div
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: glare }}
            />
          </div>

          <div className="mt-4 border-l-4 border-crimson pl-3 transition-all group-hover:border-sun group-hover:pl-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink/50">{wing?.short}</p>
            <h3 className="font-display text-xl font-bold">{meme.title}</h3>
            <p className="text-sm text-ink/60">Circa {meme.circa}</p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}
