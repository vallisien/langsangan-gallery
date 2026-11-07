import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import MemeFrame from '../components/MemeFrame'
import MemeCard from '../components/MemeCard'
import Plaque from '../components/Plaque'
import { getMeme, getWing, memes } from '../data/memes'

const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'existential-dread': '#1A1A2E',
  'absolute-nonsense': '#FCD116',
}

const VIDEO_EXTS = /\.(mp4|webm|ogg|mov|m4v)$/i

// Detect whether the meme source is landscape (width > height)
function useIsLandscape(src) {
  const [landscape, setLandscape] = useState(null) // null = unknown yet

  useEffect(() => {
    if (!src) { setLandscape(false); return }

    if (src.match(VIDEO_EXTS)) {
      const v = document.createElement('video')
      v.preload = 'metadata'
      v.onloadedmetadata = () => setLandscape(v.videoWidth > v.videoHeight)
      v.onerror = () => setLandscape(false)
      v.src = src
    } else {
      const img = new Image()
      img.onload = () => setLandscape(img.naturalWidth > img.naturalHeight)
      img.onerror = () => setLandscape(false)
      img.src = src
    }
  }, [src])

  return landscape
}

export default function Artifact() {
  const { id } = useParams()
  const meme = getMeme(id)
  const landscape = useIsLandscape(meme?.image)

  // Check if this artifact is the user's quiz result
  const [isQuizResult, setIsQuizResult] = useState(false)
  useEffect(() => {
    try {
      setIsQuizResult(localStorage.getItem('lg-quiz') === id)
    } catch {}
  }, [id])

  // Pause / resume bg music when a meme video plays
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

  if (!meme) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-4xl font-black">Artifact not found</h1>
        <Link to="/" className="mt-6 inline-block text-crimson underline">
          Back to the lobby
        </Link>
      </div>
    )
  }

  const wing = getWing(meme.wing)
  const accentColor = wingColors[meme.wing] ?? '#C8102E'
  const sameWing = memes.filter((m) => m.wing === meme.wing && m.id !== meme.id)
  const related = sameWing.length ? sameWing : memes.filter((m) => m.id !== meme.id).slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Link
        to={`/wing/${meme.wing}`}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink/60 transition hover:text-crimson"
      >
        <ArrowLeft size={14} /> Back to {wing?.short}
      </Link>

      {/* ── LANDSCAPE: media centered, plaque below ── */}
      {landscape ? (
        <div className="mt-8">
          <motion.div
            className="mx-auto max-w-4xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <MemeFrame meme={meme} className="p-5 sm:p-8" playable />
          </motion.div>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <Plaque meme={meme} wing={wing} isQuizResult={isQuizResult} accentColor={accentColor} />
          </motion.div>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-5">
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <MemeFrame meme={meme} className="p-5 sm:p-8" playable />
          </motion.div>

          <motion.div
            className="lg:col-span-2 lg:sticky lg:top-24"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <Plaque meme={meme} wing={wing} isQuizResult={isQuizResult} accentColor={accentColor} />
          </motion.div>
        </div>
      )}

      <section className="mt-24 border-t border-ink/15 pt-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Related Exhibits</h2>
        <div className="mt-8 grid items-start gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.slice(0, 3).map((m, i) => (
            <MemeCard key={m.id} meme={m} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
