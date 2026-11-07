import { useState } from 'react'
import { motion } from 'framer-motion'
import { wings } from '../data/memes'
import { playSound } from '../lib/sound'

const field =
  'mt-2 w-full border border-ink/25 bg-white px-4 py-3 text-sm outline-none transition focus:border-crimson'

export default function Guestbook() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    playSound('chime')
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.35em] text-crimson">Visitor Guestbook</p>
      <h1 className="mt-3 font-display text-5xl font-black leading-tight">Nominate a Meme</h1>
      <p className="mt-4 font-light text-ink/70">
        Think a meme deserves a place in the permanent collection? Submit it for the curators' review.
      </p>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 border-t-4 border-sun bg-ink p-8 text-cream"
        >
          <h2 className="font-display text-3xl font-bold">Salamat, dear visitor!</h2>
          <p className="mt-3 font-light text-cream/80">
            Your nomination has been received and will be reviewed by our very serious committee of curators.
          </p>
          <button onClick={() => setSubmitted(false)} className="mt-6 text-xs uppercase tracking-widest text-sun underline">
            Nominate another
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">
          <label className="block text-xs uppercase tracking-widest">
            Meme title
            <input required className={field} placeholder="e.g. Petsa de Peligro" />
          </label>

          <label className="block text-xs uppercase tracking-widest">
            Which wing does it belong in?
            <select className={field} defaultValue={wings[0].slug}>
              {wings.map((w) => (
                <option key={w.slug} value={w.slug}>
                  {w.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-xs uppercase tracking-widest">
            Why is it a masterpiece?
            <textarea required rows={4} className={field} />
          </label>

          <label className="block text-xs uppercase tracking-widest">
            Your name (optional)
            <input className={field} />
          </label>

          <button
            type="submit"
            className="w-full bg-ink px-8 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson sm:w-auto"
          >
            Submit nomination
          </button>
        </form>
      )}
    </div>
  )
}
