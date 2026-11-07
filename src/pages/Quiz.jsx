import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import MemeFrame from '../components/MemeFrame'
import { questions } from '../data/quiz'
import { memes, getMeme, getWing } from '../data/memes'
import { playSound } from '../lib/sound'

// Graduated scoring: position 0 → 4 pts, 1 → 3, 2 → 2, 3 → 1. Highest total wins.
const SCORE_WEIGHTS = [4, 3, 2, 1]

function hasValidPersonality(meme) {
  return (
    meme &&
    meme.personality &&
    meme.personality.trim() !== '' &&
    !meme.personality.startsWith('EDIT')
  )
}

function score(picks) {
  const totals = {}
  picks.forEach((opt) =>
    opt.memes.forEach((id, n) => {
      const meme = getMeme(id)
      if (!meme) return // skip orphaned references gracefully
      const weight = SCORE_WEIGHTS[n] ?? 0
      if (weight > 0) totals[id] = (totals[id] || 0) + weight
    })
  )
  const ranked = [...memes].sort((a, b) => (totals[b.id] || 0) - (totals[a.id] || 0))
  const winner = ranked.find((m) => hasValidPersonality(m)) || ranked[0]
  const winnerIdx = ranked.indexOf(winner)
  const runnerUps = ranked.slice(winnerIdx + 1).filter(hasValidPersonality).slice(0, 5)
  return { winner, runnerUps, totals }
}

// Wing color map
const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'existential-dread': '#1A1A2E',
  'absolute-nonsense': '#FCD116',
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [picks, setPicks] = useState([])
  const [chosen, setChosen] = useState(null) // which option was just picked
  const done = step >= questions.length
  const { winner: result, runnerUps, totals } = done ? score(picks) : { winner: null, runnerUps: [], totals: {} }
  const wing = result ? getWing(result.wing) : null
  const accentColor = wing ? wingColors[wing.slug] : '#C8102E'

  const choose = (opt, idx) => {
    setChosen(idx)
    setTimeout(() => {
      const next = [...picks, opt]
      setPicks(next)
      setChosen(null)
      setStep(step + 1)
      if (next.length === questions.length) {
        const { winner } = score(next)
        try { localStorage.setItem('lg-quiz', winner.id) } catch {}
        setTimeout(() => playSound('chime'), 600)
      } else {
        playSound('click')
      }
    }, 400)
  }

  const retake = () => {
    setPicks([])
    setStep(0)
    setChosen(null)
    playSound('click')
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.35em] text-crimson">Personality Quiz</p>
      <h1 className="mt-3 font-display text-5xl font-black leading-tight sm:text-6xl">
        Which meme are you?
      </h1>

      {/* Progress */}
      {!done && (
        <div className="mt-6 flex items-center gap-3">
          <div className="flex-1 h-1 overflow-hidden rounded-full bg-ink/10">
            <motion.div
              className="h-full bg-crimson rounded-full"
              animate={{ width: `${(step / questions.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="text-xs uppercase tracking-widest text-ink/40 shrink-0">
            {step} / {questions.length}
          </span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* ── QUESTION ── */}
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-ink/40">
              Question {step + 1} of {questions.length}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">
              {questions[step].q}
            </h2>

            <div className="mt-8 grid gap-3">
              {questions[step].options.map((opt, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06 }}
                  onClick={() => choose(opt, i)}
                  disabled={chosen !== null}
                  className={`group relative overflow-hidden border px-6 py-4 text-left text-sm transition-all duration-200
                    ${chosen === i
                      ? 'border-crimson bg-crimson text-cream'
                      : 'border-ink/20 bg-white hover:border-ink hover:bg-sun'
                    } disabled:cursor-default`}
                >
                  {/* Sweep fill on select */}
                  {chosen === i && (
                    <motion.span
                      className="absolute inset-0 bg-crimson"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ originX: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  <span className="relative flex items-center gap-3">
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold transition
                      ${chosen === i ? 'border-white/40 text-white' : 'border-ink/20 text-ink/40 group-hover:border-ink group-hover:text-ink'}`}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

        ) : (
          /* ── RESULT ── */
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-10"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs uppercase tracking-[0.4em]"
              style={{ color: accentColor }}
            >
              You are...
            </motion.p>

            {/* Title + meta — at the top, before the meme */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="relative mt-4"
            >
              {/* Exhibition title plate */}
              <div
                className="px-6 py-5 text-center sm:px-10 sm:py-7"
                style={{ backgroundColor: accentColor }}
              >
                <h2 className="font-display text-4xl font-black leading-tight text-cream wrap-break-words sm:text-5xl">
                  {result.title}
                </h2>
              </div>
              {/* Decorative bottom border strip */}
              <div className="mx-auto h-1.5 w-full" style={{ backgroundColor: `${accentColor}40` }} />
              <p className="mt-3 text-center text-xs uppercase tracking-widest text-ink/50">
                {result.source} · {result.circa}
              </p>
            </motion.div>

            {/* Meme frame drop */}
            <motion.div
              style={{ transformOrigin: '50% 0%' }}
              initial={{ opacity: 0, rotate: -6, y: -100 }}
              animate={{ opacity: 1, rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 55, damping: 8, opacity: { duration: 0.3 }, delay: 0.3 }}
              className="mx-auto mt-8 max-w-sm"
            >
              <div className="relative">
                <MemeFrame meme={result} className="p-4 sm:p-6" playable />
                {/* Wing badge */}
                <span
                  className="absolute -right-2 -top-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow"
                  style={{ backgroundColor: accentColor }}
                >
                  {wing?.short}
                </span>
              </div>
            </motion.div>

            {/* Personality + curator's note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mx-auto mt-8 max-w-lg"
            >
              {result.personality && !result.personality.startsWith('EDIT') && (
                <div
                  className="rounded-lg p-5 sm:p-6"
                  style={{ backgroundColor: `${accentColor}0D` }}
                >
                  <p
                    className="text-[10px] uppercase tracking-[0.3em] mb-3"
                    style={{ color: accentColor }}
                  >
                    Your Personality
                  </p>
                  <p className="text-base font-light leading-relaxed text-ink/80">
                    {result.personality}
                  </p>
                </div>
              )}

              {/* Abstract snippet */}
              <div
                className="mt-4 rounded border-l-4 bg-cream/60 p-4 text-left text-sm font-light leading-relaxed text-ink/70"
                style={{ borderColor: accentColor }}
              >
                <p className="text-[10px] uppercase tracking-widest mb-2" style={{ color: accentColor }}>
                  Curator's note
                </p>
                {result.abstract.split('\n\n')[0]}
              </div>
            </motion.div>

            {/* Runner-up comparison */}
            {runnerUps.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mt-10"
              >
                <p className="text-center text-[11px] uppercase tracking-[0.3em] text-ink/40">
                  Also close matches
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  {runnerUps.map((m) => (
                      <Link
                        key={m.id}
                        to={`/artifact/${m.id}`}
                        className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2.5 text-xs transition hover:border-crimson hover:text-crimson"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: wingColors[m.wing] }}
                        />
                        {m.title}
                      </Link>
                    ))}
                </div>
              </motion.div>
            )}

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <Link
                to={`/artifact/${result.id}`}
                className="bg-ink px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson"
              >
                See my full exhibit
              </Link>
              <Link
                to="/ticket"
                className="px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                Get my ticket
              </Link>
              <button
                onClick={retake}
                className="border border-ink px-6 py-3 text-sm uppercase tracking-widest transition hover:bg-sun"
              >
                Retake quiz
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
