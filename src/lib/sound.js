import { useSyncExternalStore } from 'react'

// All sounds are generated live with the Web Audio API: no audio files needed.
let ctx = null
let muted = false
let lastHover = 0
const listeners = new Set()

export const isMuted = () => muted
export const setMuted = (v) => {
  muted = v
  listeners.forEach((l) => l())
}
export const useMuted = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => muted,
  )

// Must be called from a click (browsers block audio until the user interacts)
export function initAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
}

function tone({ freq, to, type = 'sine', dur = 0.15, vol = 0.15, delay = 0 }) {
  const t = ctx.currentTime + delay
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

function noise({ dur = 0.5, from = 300, to = 2500, vol = 0.2, delay = 0, q = 1 }) {
  const t = ctx.currentTime + delay
  const len = Math.floor(ctx.sampleRate * dur)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  src.buffer = buf
  const f = ctx.createBiquadFilter()
  f.type = 'bandpass'
  f.Q.value = q
  f.frequency.setValueAtTime(from, t)
  f.frequency.exponentialRampToValueAtTime(to, t + dur)
  const g = ctx.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(f).connect(g).connect(ctx.destination)
  src.start(t)
  src.stop(t + dur + 0.05)
}

const sounds = {
  // gallery doors opening: heavy thud + rushing sweep
  door: () => {
    tone({ freq: 90, to: 40, dur: 0.5, vol: 0.3 })
    noise({ dur: 1, from: 200, to: 3000, vol: 0.25, q: 0.8 })
  },
  // curtains covering / revealing the page
  whoosh: () => noise({ dur: 0.45, from: 400, to: 3200, vol: 0.18 }),
  reveal: () => noise({ dur: 0.5, from: 3000, to: 300, vol: 0.12, delay: 0.1 }),
  // card / wing hover
  hover: () => tone({ freq: 700, to: 1000, dur: 0.06, vol: 0.05, type: 'triangle' }),
  click: () => tone({ freq: 500, to: 250, dur: 0.08, vol: 0.12, type: 'square' }),
  // frame being hung: wooden knocks that settle
  swing: () =>
    [0, 0.4, 0.7].forEach((d, i) =>
      tone({ freq: 130 - i * 10, to: 60, dur: 0.18, vol: 0.28 - i * 0.08, delay: d, type: 'triangle' }),
    ),
  // success: ticket, quiz result, easter eggs
  chime: () => [523, 659, 784, 1047].forEach((f, i) => tone({ freq: f, dur: 0.5, vol: 0.12, delay: i * 0.1 })),
  // security guard whistle
  whistle: () => {
    tone({ freq: 1800, to: 2400, dur: 0.12, vol: 0.1 })
    tone({ freq: 2400, to: 1900, dur: 0.18, vol: 0.1, delay: 0.13 })
  },
  lightsOff: () => {
    tone({ freq: 300, to: 60, dur: 0.4, vol: 0.2, type: 'sawtooth' })
    tone({ freq: 120, dur: 0.05, vol: 0.2, type: 'square' })
  },
  lightsOn: () => {
    tone({ freq: 120, dur: 0.05, vol: 0.2, type: 'square' })
    tone({ freq: 200, to: 900, dur: 0.35, vol: 0.15, type: 'sawtooth', delay: 0.05 })
  },
  // rating meter: higher rating = higher note
  note: (n = 1) => tone({ freq: 380 + n * 110, dur: 0.22, vol: 0.12 }),
}

export function playSound(name, arg) {
  if (muted || !ctx) return
  if (ctx.state === 'suspended') ctx.resume()
  if (name === 'hover') {
    const now = performance.now()
    if (now - lastHover < 90) return
    lastHover = now
  }
  sounds[name]?.(arg)
}