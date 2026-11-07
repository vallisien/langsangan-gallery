import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Volume2, VolumeX, ChevronDown, Ticket, ArrowRight } from 'lucide-react'
import { wings } from '../data/memes'
import { useMuted, setMuted, initAudio, playSound } from '../lib/sound'

const wingColors = {
  'avant-garde':       '#C8102E',
  'social-realism':    '#0038A8',
  'existential-dread': '#1A1A2E',
  'absolute-nonsense': '#FCD116',
}

const desktopLink = ({ isActive }) =>
  `text-sm tracking-wide transition-colors hover:text-crimson ${
    isActive ? 'font-semibold text-crimson' : 'text-ink/80'
  }`

export default function Navbar() {
  const muted = useMuted()
  const [open, setOpen] = useState(false)
  const [wingsOpen, setWingsOpen] = useState(false)
  const location = useLocation()

  const close = () => {
    setOpen(false)
    setWingsOpen(false)
  }

  // Close menu on route change
  useState(() => { close() }, [location.pathname])

  const links = [
    { to: '/', label: 'Lobby', end: true },
    { to: '/timeline', label: 'Timeline' },
    { to: '/tour', label: 'Guided Tour' },
    { to: '/quiz', label: 'Which Meme Are You?' },
    { to: '/guestbook', label: 'Guestbook' },
    { to: '/about', label: 'About' },
  ]

  const toggleSound = () => {
    initAudio()
    const next = !muted
    setMuted(next)
    if (!next) playSound('click')
  }

  const SoundToggle = ({ className = '' }) => (
    <button
      onClick={toggleSound}
      aria-label="Toggle sound"
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs uppercase tracking-widest transition ${
        muted
          ? 'border-ink/30 text-ink/40 hover:border-crimson hover:text-crimson'
          : 'border-sun bg-sun/10 text-ink hover:bg-sun/30'
      } ${className}`}
    >
      {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      <span>{muted ? 'Muted' : 'Music on'}</span>
    </button>
  )

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-[#FFFDF8]/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          {/* Logo */}
          <Link to="/" onClick={close} className="flex items-center gap-2 shrink-0">
            <img
              src="/Lansangan Gallery_Logo.png"
              alt="Lansangan Gallery logo"
              className="h-9 w-9 mix-blend-multiply"
            />
            <span className="font-display text-lg font-black tracking-tight sm:text-xl">
              LANSANGAN <span className="text-crimson">GALLERY</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-4 lg:flex">
            <ul className="flex items-center gap-4">
              <li>
                <NavLink to="/" end className={desktopLink}>Lobby</NavLink>
              </li>
              <li
                className="relative"
                onMouseEnter={() => setWingsOpen(true)}
                onMouseLeave={() => setWingsOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm tracking-wide text-ink/80 hover:text-crimson">
                  Wings <ChevronDown size={14} />
                </button>
                {wingsOpen && (
                  <ul className="absolute left-0 top-full w-72 border border-ink/15 bg-[#FFFDF8] py-2 shadow-xl">
                    {wings.map((w) => (
                      <li key={w.slug}>
                        <Link
                          to={`/wing/${w.slug}`}
                          onClick={close}
                          className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-sun"
                        >
                          <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: wingColors[w.slug] }} />
                          {w.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li>
                <NavLink to="/timeline" className={desktopLink}>Timeline</NavLink>
              </li>
              <li>
                <NavLink to="/tour" className={desktopLink}>Guided Tour</NavLink>
              </li>
              <li>
                <NavLink to="/quiz" className={desktopLink}>Quiz</NavLink>
              </li>
              <li>
                <NavLink to="/guestbook" className={desktopLink}>Guestbook</NavLink>
              </li>
              <li>
                <NavLink to="/about" className={desktopLink}>About</NavLink>
              </li>
            </ul>
            <Link
              to="/ticket"
              className="flex shrink-0 items-center gap-2 bg-ink px-4 py-2 text-xs uppercase tracking-widest text-cream transition hover:bg-crimson"
            >
              <Ticket size={14} /> Get ticket
            </Link>
            <SoundToggle />
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Icon-only sound toggle for mobile navbar */}
            <button
              onClick={toggleSound}
              aria-label="Toggle sound"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                muted
                  ? 'border-ink/30 text-ink/40 hover:border-crimson hover:text-crimson'
                  : 'border-sun bg-sun/10 text-ink hover:bg-sun/30'
              }`}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 transition hover:bg-sun"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu overlay */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 z-50 flex w-[85vw] max-w-sm flex-col bg-[#FFFDF8] shadow-2xl lg:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
                <Link to="/" onClick={close} className="flex items-center gap-2">
                  <img src="/Lansangan Gallery_Logo.png" alt="" className="h-7 w-7 mix-blend-multiply" />
                  <span className="font-display text-base font-black">
                    LANSANGAN <span className="text-crimson">GALLERY</span>
                  </span>
                </Link>
                <button
                  onClick={close}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition hover:bg-sun"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable nav content */}
              <div className="flex-1 overflow-y-auto px-6 py-6">

                {/* Main links */}
                <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-ink/40">Navigate</p>
                <ul className="space-y-1">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.to}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <NavLink
                        to={l.to}
                        end={l.end}
                        onClick={close}
                        className={({ isActive }) =>
                          `group flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition ${
                            isActive
                              ? 'bg-crimson/10 text-crimson'
                              : 'text-ink hover:bg-sun/40'
                          }`
                        }
                      >
                        {l.label}
                        <ArrowRight size={14} className="opacity-0 transition group-hover:opacity-100" />
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>

                {/* Wings section */}
                <div className="mt-8">
                  <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-ink/40">Exhibition Wings</p>
                  <ul className="space-y-1">
                    {wings.map((w, i) => (
                      <motion.li
                        key={w.slug}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25 + i * 0.05 }}
                      >
                        <Link
                          to={`/wing/${w.slug}`}
                          onClick={close}
                          className="group flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition hover:bg-sun/40"
                        >
                          <span
                            className="h-3 w-3 shrink-0 rounded-full"
                            style={{ backgroundColor: wingColors[w.slug] }}
                          />
                          <span className="flex-1 font-medium text-ink">{w.short}</span>
                          <span className="text-xs text-ink/40">{w.subtitle}</span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Drawer footer */}
              <div className="border-t border-ink/10 px-6 py-5 space-y-3">
                <Link
                  to="/ticket"
                  onClick={close}
                  className="flex w-full items-center justify-center gap-2 bg-ink py-3 text-sm uppercase tracking-widest text-cream transition hover:bg-crimson"
                >
                  <Ticket size={15} /> Get your ticket
                </Link>
                <SoundToggle className="w-full justify-center" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
