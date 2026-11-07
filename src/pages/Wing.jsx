import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import MemeCard from '../components/MemeCard'
import RevealText from '../components/RevealText'
import { wings, memes, getWing } from '../data/memes'

export default function Wing() {
  const { slug } = useParams()
  const wing = getWing(slug)
  const scrollKey = `wing-scroll-${slug}`
  const didRestore = useRef(false)

  // Restore scroll position when returning to this wing
  useEffect(() => {
    if (didRestore.current) return
    didRestore.current = true
    const saved = sessionStorage.getItem(scrollKey)
    if (saved) {
      requestAnimationFrame(() => window.scrollTo({ top: parseInt(saved), behavior: 'instant' }))
    }
  }, [scrollKey])

  // Save scroll position when leaving this wing
  useEffect(() => {
    const save = () => sessionStorage.setItem(scrollKey, String(window.scrollY))
    window.addEventListener('beforeunload', save)
    // Also save on any click that leads away (React Router navigations)
    const handleClick = () => save()
    document.addEventListener('click', handleClick)
    return () => {
      save()
      window.removeEventListener('beforeunload', save)
      document.removeEventListener('click', handleClick)
    }
  }, [scrollKey])

  if (!wing) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-4xl font-black">Wing not found</h1>
        <Link to="/" className="mt-6 inline-block text-crimson underline">
          Back to the lobby
        </Link>
      </div>
    )
  }

  const items = memes.filter((m) => m.wing === slug)
  const number = wings.findIndex((w) => w.slug === slug) + 1

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
      <motion.header
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-b border-ink/15 pb-10"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-crimson">Wing 0{number}</p>
        <RevealText
          text={wing.name}
          className="mt-3 font-display text-4xl font-black leading-tight sm:text-6xl"
        />
        <p className="mt-2 text-sm uppercase tracking-[0.2em] text-flagblue">{wing.subtitle}</p>
        <p className="mt-6 max-w-2xl text-lg font-light text-ink/70">{wing.description}</p>
        <p className="mt-6 text-xs uppercase tracking-widest text-ink/50">
          {items.length} {items.length === 1 ? 'artifact on display' : 'artifacts on display'}
        </p>
      </motion.header>

      <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
        {items.map((m, i) => (
          <div key={m.id} className="mb-8 break-inside-avoid">
            <MemeCard meme={m} index={i} />
          </div>
        ))}
      </div>

      <nav className="mt-20 border-t border-ink/15 pt-8">
        <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Continue your visit</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {wings
            .filter((w) => w.slug !== slug)
            .map((w) => (
              <Link key={w.slug} to={`/wing/${w.slug}`} className="border border-ink/20 px-4 py-2 text-sm transition hover:bg-sun">
                {w.short}
              </Link>
            ))}
        </div>
      </nav>
    </div>
  )
}
