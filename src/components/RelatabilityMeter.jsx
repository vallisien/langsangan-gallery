import { useState } from 'react'
import { playSound } from '../lib/sound'

const labels = [
  'Not really me',
  'A little bit',
  'Pretty relatable',
  'Very relatable',
  "That's literally me",
]

const read = (key) => {
  try {
    return Number(localStorage.getItem(key)) || 0
  } catch {
    return 0
  }
}

// Visitors rate how relatable the meme is. Saved in their own browser. Use key={meme.id} when rendering.
export default function RelatabilityMeter({ id }) {
  const key = `lg-rate-${id}`
  const [rating, setRating] = useState(() => read(key))
  const [hover, setHover] = useState(0)

  const rate = (n) => {
    setRating(n)
    playSound('note', n)
    try {
      localStorage.setItem(key, String(n))
    } catch {
      /* ignore */
    }
  }
  const shown = hover || rating

  return (
    <div className="mt-8 border-t border-cream/15 pt-6">
      <h2 className="text-xs uppercase tracking-[0.25em] text-sun">Pinoy Relatability Meter</h2>
      <div className="mt-4 flex gap-2" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onMouseEnter={() => setHover(n)}
            onClick={() => rate(n)}
            aria-label={`${n}/5`}
            className={`min-h-[44px] flex-1 transition-all duration-300 sm:min-h-0 sm:h-3 hover:scale-y-150 ${n <= shown ? 'bg-sun' : 'bg-cream/20'}`}
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-cream/80">
        {shown
          ? labels[shown - 1]
          : 'Rate how relatable this is to you'}
      </p>
      <p className="mt-1 text-[11px] text-cream/40">Saved in your browser</p>
    </div>
  )
}
