import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { ArrowRight, Compass, Clock, HelpCircle, Ticket } from 'lucide-react'
import MemeFrame from '../components/MemeFrame'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import { introState } from '../lib/intro'
import { playSound } from '../lib/sound'
import { wings, memes, getWing } from '../data/memes'

// A frame that floats and drifts with the mouse (parallax)
function Floating({ meme, mx, my, depth, rot, dur, delay, className }) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth])
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth])

  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: rot * 3 }}
        animate={{ opacity: 1, scale: 1, rotate: [rot, rot + 4, rot], y: [0, -18, 0] }}
        transition={{
          opacity: { duration: 0.8, delay },
          scale: { type: 'spring', stiffness: 80, damping: 12, delay },
          rotate: { duration: dur, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: dur, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <Link
          to={`/artifact/${meme.id}`}
          className="block transition-opacity hover:opacity-80"
          onMouseEnter={() => playSound('hover')}
        >
          <MemeFrame meme={meme} />
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default function Home() {
  // Right after the visitor clicks Enter, wait for the doors to open before animating the hero
  const base = introState.justEntered ? 1.0 : 0
  useEffect(() => {
    introState.justEntered = false
  }, [])

  const fadeUp = (d = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: base + d, ease: 'easeOut' },
  })

  const spot = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const featured = memes.find((m) => m.featured) ?? memes[0]
  const featuredWing = getWing(featured.wing)
  const pick = (i) => memes[i % memes.length]

  const floaters = [
    { meme: pick(0), depth: 40, rot: 6, dur: 6, className: 'right-[6%] top-[4%] w-52' },
    { meme: pick(2), depth: 75, rot: -8, dur: 7.5, className: 'right-[28%] top-[38%] w-44' },
    { meme: pick(4), depth: 25, rot: 4, dur: 5.5, className: 'right-[4%] bottom-[2%] w-48' },
  ]

  const onHeroMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const handleMove = (e) => {
    const r = spot.current.getBoundingClientRect()
    spot.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    spot.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const visit = [
    { to: '/tour', icon: Compass, title: 'Guided Tour', text: 'Walk through every exhibit, one by one.' },
    { to: '/timeline', icon: Clock, title: 'Meme Timeline', text: 'See how Pinoy humor evolved online.' },
    { to: '/quiz', icon: HelpCircle, title: 'Which Meme Are You?', text: '4 quick questions. 1 meme. No refunds.' },
    { to: '/ticket', icon: Ticket, title: 'Get Your Ticket', text: 'Free admission, with a souvenir to save.' },
  ]

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section onMouseMove={onHeroMove} className="relative overflow-hidden h-[calc(100vh-4rem)] flex flex-col justify-center">
        {/* Video background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          src="/hero_bg.mp4"
        />
        {/* Gradient overlay so text stays legible */}
        <div className="absolute inset-0 bg-[#FFFDF8]/60 sm:bg-transparent sm:bg-linear-to-r sm:from-[#FFFDF8] sm:via-[#FFFDF8]/50 sm:to-transparent" />
        <div className="relative w-full max-w-6xl mx-auto px-5 pb-12 pt-10 sm:pt-14">
          <div className="absolute inset-0 z-20 hidden lg:block">
            {floaters.map((f, i) => (
              <Floating key={i} {...f} mx={mx} my={my} delay={base + 0.8 + i * 0.25} />
            ))}
          </div>

          <div className="relative z-30 max-w-[90%] sm:max-w-[70%] lg:max-w-[52%]">
            <motion.p {...fadeUp(0)} className="text-xs uppercase tracking-[0.35em] text-crimson">
              Now open · Free admission
            </motion.p>

            <h1 className="mt-4 font-display text-5xl font-black leading-[0.95] sm:text-7xl lg:text-9xl">
              <RevealText as="span" text="Lansangan" className="block" delay={base + 0.1} />
              <RevealText as="span" text="Gallery" className="block italic text-crimson" delay={base + 0.35} />
            </h1>

            <motion.p {...fadeUp(0.6)} className="mt-6 font-display text-2xl italic text-ink/60">
              Museo ng Meme
            </motion.p>

            <motion.p {...fadeUp(0.75)} className="mt-6 max-w-xl text-lg font-light text-ink/70">
              "A permanent collection of the Philippines' finest digital artifacts, curated with far more seriousness than they deserve."
            </motion.p>

            <motion.div {...fadeUp(0.9)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#wings"
                className="inline-flex items-center justify-center bg-ink px-6 py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-sun hover:text-ink"
              >
                Enter the galleries
              </a>
              <Link
                to="/tour"
                className="inline-flex items-center justify-center border border-ink px-6 py-3 text-sm uppercase tracking-widest text-ink transition hover:bg-crimson hover:text-cream"
              >
                Take the guided tour
              </Link>
              <a
                href="#masterpiece"
                className="inline-flex items-center gap-1.5 text-sm uppercase tracking-widest text-ink/60 underline underline-offset-4 transition hover:text-crimson"
              >
                See the masterpiece <ArrowRight size={13} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ───────── CURATOR'S WELCOME ───────── */}
      <section className="bg-cream/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Curator's Welcome</h2>
              <div className="mt-4 h-px w-16 bg-crimson" />
              <p className="mt-4 text-sm font-light text-ink/50">
                A word from the gallery's very serious curatorial staff.
              </p>
            </div>
            <motion.blockquote
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-2"
            >
              <p className="font-display text-2xl italic leading-snug md:text-3xl">
                <span className="text-4xl text-crimson leading-none">&ldquo;</span>
                Welcome, dear visitor. Please refrain from touching the artifacts, laughing too loudly, or
                tagging your barkada in the comments. Everything here is protected by the sacred law of
                &lsquo;relatable.&rsquo;
                <span className="text-4xl text-crimson leading-none">&rdquo;</span>
              </p>
              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-ink/40">
                — The Curators
              </p>
            </motion.blockquote>
          </div>
        </div>
      </section>

      {/* ───────── FEATURED MASTERPIECE ───────── */}
      <section
        id="masterpiece"
        ref={spot}
        onMouseMove={handleMove}
        className="relative overflow-hidden bg-ink text-cream"
        style={{ '--x': '50%', '--y': '35%' }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(520px circle at var(--x) var(--y), rgba(252,209,22,0.2), transparent 60%)',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-sun" />
            <p className="text-xs uppercase tracking-[0.35em] text-sun">Masterpiece of the Month</p>
          </div>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
            {/* Drops in and swings like it's being hung on the wall (with wooden knocks) */}
            <motion.div
              style={{ transformOrigin: '50% 0%' }}
              initial={{ opacity: 0, rotate: -10, y: -160 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              onViewportEnter={() => playSound('swing')}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring', stiffness: 45, damping: 6, mass: 1.2, opacity: { duration: 0.4 } }}
            >
              <div className="relative mx-auto max-w-lg">
                <span className="absolute -top-3 left-1/2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-sun" />
                <MemeFrame meme={featured} playable className="p-5 sm:p-8" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-cream/50">{featuredWing?.name}</p>
              <h2 className="mt-2 font-display text-4xl font-black sm:text-5xl">{featured.title}</h2>
              <p className="mt-2 text-sm text-cream/60">
                {featured.source} · Circa {featured.circa}
              </p>
              <p className="mt-6 max-w-md font-light leading-relaxed text-cream/80">
                {featured.abstract.split('\n\n')[0]}
              </p>
              <Link
                to={`/artifact/${featured.id}`}
                className="mt-8 inline-flex items-center gap-2 border-b-2 border-sun pb-1 text-sm uppercase tracking-widest transition-all hover:gap-4"
              >
                View full exhibit <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── FLOOR PLAN / WINGS ───────── */}
      <section id="wings" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Floor Plan</h2>
        <p className="mt-2 font-display text-4xl font-black sm:text-5xl">The Exhibition Wings</p>
        <p className="mt-3 max-w-2xl text-sm font-light text-ink/60">
          The collection is organized into four thematic wings, each exploring a distinct vein of Filipino digital culture.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {wings.map((w, i) => {
            const count = memes.filter((m) => m.wing === w.slug).length
            return (
              <motion.div
                key={w.slug}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                <Link
                  to={`/wing/${w.slug}`}
                  onMouseEnter={() => playSound('hover')}
                  className="group relative flex h-full flex-col gap-4 overflow-hidden border border-ink/15 p-7 transition-colors duration-300 hover:border-ink"
                >
                  <span className="absolute inset-0 origin-left scale-x-0 bg-sun transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <div className="relative flex items-start gap-5">
                    <span className="font-display text-5xl font-black text-ink/15 transition-colors group-hover:text-crimson">
                      0{i + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl font-bold leading-tight">{w.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-flagblue">{w.subtitle}</p>
                    </div>
                    <span className="rounded-full border border-ink/15 bg-[#FFFDF8] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink/50 transition group-hover:border-ink group-hover:text-ink">
                      {count} exhibits
                    </span>
                  </div>
                  <p className="relative text-sm font-light leading-relaxed text-ink/70">{w.description}</p>
                  <span className="relative mt-auto inline-flex items-center gap-1 text-xs uppercase tracking-widest text-ink/40 transition group-hover:gap-3 group-hover:text-crimson">
                    Enter this wing <ArrowRight size={12} />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ───────── PLAN YOUR VISIT ───────── */}
      <section className="border-t border-ink/10 bg-cream/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-xs uppercase tracking-[0.3em] text-crimson">Plan Your Visit</h2>
          <p className="mt-2 font-display text-3xl font-black sm:text-4xl">Make it an experience</p>
          <p className="mt-3 max-w-2xl text-sm font-light text-ink/60">
            Beyond browsing the collection — take the tour, find your meme, and walk away with a souvenir.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visit.map((v, i) => (
              <motion.div
                key={v.to}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={v.to}
                  onMouseEnter={() => playSound('hover')}
                  className="group flex h-full flex-col border border-ink/15 bg-[#FFFDF8] p-6 transition hover:-translate-y-1 hover:border-ink hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <v.icon className="text-crimson transition group-hover:rotate-12" size={28} />
                    <span className="font-display text-3xl font-black text-ink/10 transition-colors group-hover:text-ink/20">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 flex-1 text-sm font-light leading-relaxed text-ink/70">{v.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest text-ink/40 transition group-hover:gap-3 group-hover:text-crimson">
                    Start <ArrowRight size={12} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
