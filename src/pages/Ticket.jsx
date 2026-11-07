import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { wings, getMeme, getWing } from '../data/memes'
import { playSound } from '../lib/sound'

const W = 1200
const H = 480

// Draws the ticket on a canvas, so the same image can be shown and downloaded
async function drawTicket(canvas, { name, number, wingName }) {
  await Promise.all([
    document.fonts.load('900 80px "Playfair Display"'),
    document.fonts.load('italic 700 80px "Playfair Display"'),
    document.fonts.load('600 20px Poppins'),
  ])
  const c = canvas.getContext('2d')
  c.clearRect(0, 0, W, H)

  // paper + stub
  c.fillStyle = '#FFF4E0'
  c.fillRect(0, 0, W, H)
  c.fillStyle = '#1A1A2E'
  c.fillRect(840, 0, 360, H)

  // flag stripe
  ;['#C8102E', '#FCD116', '#0038A8'].forEach((col, i) => {
    c.fillStyle = col
    c.fillRect((i * W) / 3, 0, W / 3, 14)
  })

  // main text
  c.textBaseline = 'alphabetic'
  c.fillStyle = '#C8102E'
  c.font = '600 22px Poppins, sans-serif'
  c.fillText('ADMIT ONE  ·  FREE ADMISSION', 60, 70)

  c.fillStyle = '#1A1A2E'
  c.font = '900 84px "Playfair Display", Georgia, serif'
  c.fillText('LANSANGAN', 60, 160)
  c.fillStyle = '#C8102E'
  c.font = 'italic 700 84px "Playfair Display", Georgia, serif'
  c.fillText('Gallery', 60, 245)
  c.fillStyle = 'rgba(26,26,46,0.6)'
  c.font = '400 26px Poppins, sans-serif'
  c.fillText('Museo ng Meme', 60, 292)

  c.strokeStyle = 'rgba(26,26,46,0.2)'
  c.lineWidth = 2
  c.beginPath()
  c.moveTo(60, 320)
  c.lineTo(790, 320)
  c.stroke()

  c.fillStyle = 'rgba(26,26,46,0.5)'
  c.font = '600 15px Poppins, sans-serif'
  c.fillText('VISITOR', 60, 355)
  c.fillText('DATE', 520, 355)
  c.fillText('WING PASS', 60, 430)

  // name, shrinking the font if it is long
  c.fillStyle = '#1A1A2E'
  let size = 40
  c.font = `700 ${size}px "Playfair Display", Georgia, serif`
  while (c.measureText(name).width > 420 && size > 18) {
    size -= 2
    c.font = `700 ${size}px "Playfair Display", Georgia, serif`
  }
  c.fillText(name, 60, 398)

  c.font = '500 28px Poppins, sans-serif'
  c.fillText(new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' }), 520, 398)
  c.font = '500 20px Poppins, sans-serif'
  c.fillText(wingName, 200, 430)

  // stub
  c.textAlign = 'center'
  c.fillStyle = 'rgba(255,244,224,0.6)'
  c.font = '600 18px Poppins, sans-serif'
  c.fillText('VISITOR NO.', 1020, 80)
  c.fillStyle = '#FCD116'
  c.font = '900 84px "Playfair Display", Georgia, serif'
  c.fillText(number, 1020, 165)
  c.fillStyle = '#FFF4E0'
  c.font = '600 20px Poppins, sans-serif'
  c.fillText('ADMIT ONE', 1020, 215)

  // barcode seeded from the visitor number
  let seed = Number(number) * 7919
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  c.fillStyle = '#FFF4E0'
  for (let x = 880; x < 1150; ) {
    const bw = 2 + Math.floor(rnd() * 6)
    c.fillRect(x, 250, bw, 140)
    x += bw + 2 + Math.floor(rnd() * 5)
  }
  c.font = '500 18px monospace'
  c.fillText(`LG-2026-${number}`, 1020, 430)
  c.textAlign = 'left'

  // perforation holes between ticket and stub (transparent)
  c.save()
  c.globalCompositeOperation = 'destination-out'
  for (let y = 24; y < H; y += 36) {
    c.beginPath()
    c.arc(840, y, 9, 0, Math.PI * 2)
    c.fill()
  }
  ;[[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => {
    c.beginPath()
    c.arc(x, y, 26, 0, Math.PI * 2)
    c.fill()
  })
  c.restore()
}

const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'existential-dread': '#1A1A2E',
  'absolute-nonsense': '#FCD116',
  'all-wings':         '#000000',
}

const wingOptions = [
  ...wings.map((w) => ({ value: w.slug, label: w.short })),
  { value: 'all-wings', label: 'All Wings Pass' },
]

// Default wing from the visitor's quiz result if they took it, otherwise "all-wings"
function defaultWing() {
  try {
    const id = localStorage.getItem('lg-quiz')
    const wing = getWing(getMeme(id)?.wing)
    if (wing) return wing.slug
  } catch {
    /* ignore */
  }
  return 'all-wings'
}

export default function Ticket() {
  const canvasRef = useRef(null)
  const [name, setName] = useState('')
  const [selectedWing, setSelectedWing] = useState(defaultWing)
  const [ticket, setTicket] = useState(null)

  const generate = (e) => {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) return
    const wingName =
      selectedWing === 'all-wings'
        ? 'All Wings Pass'
        : getWing(selectedWing)?.name ?? 'All Wings Pass'
    setTicket({
      name: clean,
      number: String(Math.floor(Math.random() * 9000) + 1000),
      wingName,
    })
    playSound('chime')
  }

  useEffect(() => {
    if (ticket && canvasRef.current) drawTicket(canvasRef.current, ticket)
  }, [ticket])

  const download = () => {
    const a = document.createElement('a')
    a.download = `Lansangan-Gallery-Ticket-${ticket.number}.png`
    a.href = canvasRef.current.toDataURL('image/png')
    a.click()
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.35em] text-crimson">Admission</p>
      <h1 className="mt-3 font-display text-5xl font-black leading-tight sm:text-6xl">Get Your Ticket</h1>
      <p className="mt-4 max-w-xl font-light text-ink/70">
        Admission is free. Enter your name, pick your wing pass, and we will print your very official visitor ticket.
      </p>

      <form onSubmit={generate} className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            required
            placeholder="Your name"
            className="flex-1 border border-ink/25 bg-white px-4 py-3 text-sm outline-none transition focus:border-crimson"
          />
          <button type="submit" className="bg-ink px-8 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson">
            {ticket ? 'Reprint ticket' : 'Print my ticket'}
          </button>
        </div>

        {/* Wing pass selector */}
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ink/50 mb-3">Select your wing pass</p>
          <div className="flex flex-wrap gap-2">
            {wingOptions.map((opt) => {
              const active = selectedWing === opt.value
              const color = wingColors[opt.value]
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedWing(opt.value)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs uppercase tracking-widest transition ${
                    active
                      ? 'border-ink text-ink'
                      : 'border-ink/20 text-ink/50 hover:border-ink/40'
                  }`}
                  style={active ? { backgroundColor: `${color}15` } : {}}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>
      </form>

      {ticket && (
        <motion.div
          key={ticket.number}
          initial={{ opacity: 0, y: -120, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 70, damping: 12 }}
          className="mt-12"
        >
          <canvas ref={canvasRef} width={W} height={H} className="w-full drop-shadow-2xl" />
          <button
            onClick={download}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-ink px-6 py-3 text-xs uppercase tracking-widest transition hover:bg-sun sm:w-auto"
          >
            <Download size={14} /> Download ticket (PNG)
          </button>
        </motion.div>
      )}
    </div>
  )
}
