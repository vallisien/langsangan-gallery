import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Map, ExternalLink } from 'lucide-react'
import MemeFrame from '../components/MemeFrame'
import Plaque from '../components/Plaque'
import { memes, wings, getWing } from '../data/memes'
import { playSound } from '../lib/sound'

// Exhibits in wing order
const stops = wings.flatMap((w) => memes.filter((m) => m.wing === w.slug))

// Wing colour map for accent theming per room
const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'absolute-nonsense': '#FCD116',
  'existential-dread': '#1A1A2E',
}

const slideVariants = {
  enter: (d) => ({ opacity: 0, x: d * 120, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit:  (d) => ({ opacity: 0, x: d * -120, scale: 0.97 }),
}

export default function Tour() {
  const [i, setI] = useState(-1) // -1 = start, stops.length = finish
  const [dir, setDir] = useState(1)
  const [phase, setPhase] = useState('idle') // 'idle' | 'closing' | 'opening'
  const [showMap, setShowMap] = useState(false)

  // Pause bg music when a video plays, resume when it stops
  useEffect(() => {
    const onPlay  = () => window.dispatchEvent(new CustomEvent('bg-music-pause'))
    const onPause = () => window.dispatchEvent(new CustomEvent('bg-music-resume'))
    window.addEventListener('meme-video-play',  onPlay)
    window.addEventListener('meme-video-pause', onPause)
    return () => {
      window.removeEventListener('meme-video-play',  onPlay)
      window.removeEventListener('meme-video-pause', onPause)
      window.dispatchEvent(new CustomEvent('bg-music-resume'))
    }
  }, [])

  // Two-phase curtain: close → swap content → open
  const go = useCallback((n) => {
    const next = Math.max(-1, Math.min(stops.length, n))
    if (next === i || phase !== 'idle') return
    const newDir = next > i ? 1 : -1
    setDir(newDir)
    setPhase('closing')
    playSound('whoosh')

    // After curtain fully closes (0.5s), swap content then open
    setTimeout(() => {
      setI(next)
      window.scrollTo({ top: 0, behavior: 'instant' })
      setPhase('opening')
      // After curtain fully opens (0.5s), go idle
      setTimeout(() => setPhase('idle'), 500)
    }, 500)
  }, [i, phase])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'ArrowRight') go(i + 1)
      if (e.key === 'ArrowLeft')  go(i - 1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [go, i])

  const stop = stops[i]
  const wing = stop ? getWing(stop.wing) : null
  const accentColor = wing ? wingColors[wing.slug] : '#C8102E'
  const firstOfWing = stop && stops.findIndex((m) => m.wing === stop.wing) === i
  const wingIndex = wing ? wings.findIndex((w) => w.slug === wing.slug) : -1
  const busy = phase !== 'idle'
  const showNav = i >= 0 && i < stops.length

  return (
    <div className="relative min-h-screen">

      {/* ── THEATER CURTAIN — two red panels part from center ── */}
      {/* Left panel */}
      <motion.div
        className="pointer-events-none fixed inset-y-0 left-0 z-50 w-1/2 overflow-hidden"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4A0808 0px, #7B1818 16px, #A52828 32px, #7B1818 48px, #4A0808 64px)',
          boxShadow: 'inset -10px 0 16px rgba(0,0,0,0.35)',
        }}
        animate={{ x: phase === 'closing' ? '0%' : '-100.5%' }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      />
      {/* Right panel */}
      <motion.div
        className="pointer-events-none fixed inset-y-0 right-0 z-50 w-1/2 overflow-hidden"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4A0808 0px, #7B1818 16px, #A52828 32px, #7B1818 48px, #4A0808 64px)',
          boxShadow: 'inset 10px 0 16px rgba(0,0,0,0.35)',
        }}
        animate={{ x: phase === 'closing' ? '0%' : '100.5%' }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      />
      {/* Valance (top pelmet) — drops down when closed, lifts when open */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-50 h-10 w-full overflow-hidden"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4A0808 0px, #7B1818 16px, #A52828 32px, #7B1818 48px, #4A0808 64px)',
          borderBottom: '2px solid #3B0606',
        }}
        animate={{ y: phase === 'closing' ? '0%' : '-100%' }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Gold fringe hanging from the valance */}
        <div
          className="absolute bottom-0 left-0 h-3 w-full"
          style={{
            background:
              'repeating-linear-gradient(90deg, #B8860B 0px, #FCD116 5px, #DAA520 10px, #B8860B 15px)',
          }}
        />
      </motion.div>

      {/* ── ROOM COLOUR BACKDROP ── */}
      <motion.div
        className="pointer-events-none fixed inset-0 -z-10"
        animate={{ backgroundColor: stop ? `${accentColor}08` : 'transparent' }}
        transition={{ duration: 0.6 }}
      />

      <div className="mx-auto max-w-6xl px-5 py-10">

        {/* ── HEADER BAR ── */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <p className="text-xs uppercase tracking-[0.35em] text-crimson">Guided Tour</p>
          </div>

          <div className="flex items-center gap-4">
            {i >= 0 && i < stops.length && (
              <p className="text-xs uppercase tracking-widest text-ink/50">
                {i + 1} / {stops.length}
              </p>
            )}
            <button
              onClick={() => setShowMap((v) => !v)}
              className="flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1.5 text-xs uppercase tracking-widest text-ink/60 transition hover:border-ink hover:text-ink"
            >
              <Map size={12} /> Floor plan
            </button>
          </div>
        </div>

        {/* ── WING MAP DRAWER ── */}
        <AnimatePresence>
          {showMap && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden"
            >
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-ink/10 bg-cream/60 p-4 sm:grid-cols-4">
                {wings.map((w, wi) => {
                  const wingStops = stops.filter((m) => m.wing === w.slug)
                  const currentInWing = stop?.wing === w.slug
                  return (
                    <div
                      key={w.slug}
                      className={`rounded border p-3 text-xs transition ${currentInWing ? 'border-crimson bg-white' : 'border-ink/10 bg-white/50'}`}
                    >
                      <p className="font-bold uppercase tracking-widest" style={{ color: wingColors[w.slug] }}>
                        Wing 0{wi + 1}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-black leading-tight">{w.short}</p>
                      <p className="mt-1 text-ink/50">{wingStops.length} exhibits</p>
                      <button
                        onClick={() => {
                          const first = stops.findIndex((m) => m.wing === w.slug)
                          go(first)
                          setShowMap(false)
                        }}
                        className="mt-2 text-[10px] uppercase tracking-widest text-crimson hover:underline"
                      >
                        Jump here →
                      </button>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── MAIN CONTENT ── */}
        <div className="min-h-[70vh] pt-8">
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >

              {/* START SCREEN */}
              {i === -1 && (
                <div className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src="/Lansangan Gallery_Logo.png"
                      alt="Lansangan Gallery"
                      className="mx-auto mb-6 h-24 w-24"
                    />
                    <h1 className="font-display text-5xl font-black sm:text-7xl">
                      The Guided Tour
                    </h1>
                    <p className="mx-auto mt-4 max-w-lg text-lg font-light text-ink/70">
                      {stops.length} exhibits across {wings.length} wings. Walk at your own pace — use the buttons, arrow keys, or the floor plan above.
                    </p>
                  </motion.div>

                  {/* Wing preview cards */}
                  <div className="mt-10 grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
                    {wings.map((w, wi) => (
                      <motion.button
                        key={w.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + wi * 0.1 }}
                        onClick={() => {
                          const first = stops.findIndex((m) => m.wing === w.slug)
                          go(first)
                        }}
                        className="rounded border border-ink/15 bg-white p-3 text-left transition hover:border-ink hover:shadow-md"
                      >
                        <span
                          className="block h-1.5 w-8 rounded-full"
                          style={{ backgroundColor: wingColors[w.slug] }}
                        />
                        <p className="mt-2 font-display text-sm font-bold leading-tight">{w.short}</p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-widest text-ink/50">
                          {stops.filter((m) => m.wing === w.slug).length} exhibits
                        </p>
                      </motion.button>
                    ))}
                  </div>

                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => go(0)}
                    className="mt-10 bg-ink px-10 py-4 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson"
                  >
                    Begin from the start
                  </motion.button>
                </div>
              )}

              {/* EXHIBIT STOP */}
              {stop && (
                <div>
                  {/* Wing transition banner */}
                  {firstOfWing && (
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="mb-8 flex items-center gap-4 border-l-4 bg-cream/60 p-5"
                      style={{ borderColor: accentColor }}
                    >
                      <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-ink/50">
                          Entering Wing 0{wingIndex + 1}
                        </p>
                        <p className="font-display text-2xl font-bold">{wing?.name}</p>
                        <p className="mt-1 text-sm font-light text-ink/60">{wing?.description}</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Exhibit number badge */}
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{ backgroundColor: accentColor }}
                    >
                      {i + 1}
                    </span>
                    <Link
                      to={`/artifact/${stop.id}`}
                      className="flex items-center gap-1 text-xs uppercase tracking-widest text-ink/50 transition hover:text-crimson"
                    >
                      Open full exhibit <ExternalLink size={10} />
                    </Link>
                  </div>

                  <div className="grid items-start gap-10 lg:grid-cols-5">
                    <div className="lg:col-span-3">
                      <MemeFrame meme={stop} className="p-5 sm:p-8" playable />
                    </div>
                    <div className="lg:col-span-2 lg:sticky lg:top-24">
                      <Plaque meme={stop} wing={wing} />
                    </div>
                  </div>
                </div>
              )}

              {/* FINISH SCREEN */}
              {i === stops.length && (
                <div className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sun text-ink">
                      <span className="font-display text-3xl font-black">✓</span>
                    </div>
                    <h1 className="font-display text-5xl font-black sm:text-7xl">Tour complete!</h1>
                    <p className="mx-auto mt-4 max-w-lg text-lg font-light text-ink/70">
                      You've seen all {stops.length} exhibits across {wings.length} wings. The gallery thanks you for your visit.
                    </p>
                  </motion.div>

                  {/* Quiz callout */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-12 max-w-xl border-l-4 border-crimson bg-cream/60 p-6 text-left"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-crimson">Before you leave...</p>
                    <p className="mt-2 font-display text-2xl font-bold leading-snug">
                      You've seen the art — now find out which one <em>you</em> are.
                    </p>
                    <p className="mt-2 text-sm font-light text-ink/60">
                      Five quick questions. One meme. Discover your digital personality and take home a souvenir ticket with your result.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        to="/quiz"
                        className="bg-crimson px-7 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-ink"
                      >
                        Take the quiz →
                      </Link>
                      <Link
                        to="/ticket"
                        className="bg-sun px-6 py-3 text-sm uppercase tracking-widest text-ink transition hover:bg-crimson hover:text-cream"
                      >
                        Get your ticket
                      </Link>
                      <button
                        onClick={() => go(-1)}
                        className="border border-ink px-6 py-3 text-sm uppercase tracking-widest transition hover:bg-sun"
                      >
                        Restart tour
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}

            </motion.div>
          </div>

        {/* ── NAVIGATION CONTROLS — fixed at bottom of viewport ── */}
        {showNav && (
          <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-ink/15 bg-[#FFFDF8]/95 backdrop-blur" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
            <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4">

              {/* Previous */}
              {i > 0 ? (
                <button
                  onClick={() => go(i - 1)}
                  disabled={busy}
                  className="flex shrink-0 items-center gap-2 border border-ink/30 px-5 py-3 text-xs uppercase tracking-widest transition hover:bg-sun disabled:opacity-40"
                >
                  <ArrowLeft size={14} /> <span className="hidden sm:inline">Previous</span>
                </button>
              ) : (
                <div className="w-10 sm:w-28 shrink-0" />
              )}

              {/* Progress bar + label */}
              <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: accentColor }}
                    animate={{ width: `${((i + 1) / stops.length) * 100}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-ink/40">
                  {wing?.short} · {i + 1} of {stops.length}
                </p>
              </div>

              {/* Next / Finish */}
              <button
                onClick={() => go(i + 1)}
                disabled={busy}
                className="flex shrink-0 items-center gap-2 px-5 py-3 text-xs uppercase tracking-widest text-cream transition disabled:opacity-40"
                style={{ backgroundColor: accentColor }}
              >
                {i === stops.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Spacer so footer isn't hidden behind the fixed nav */}
        {showNav && <div className="h-24" />}

      </div>
    </div>
  )
}
