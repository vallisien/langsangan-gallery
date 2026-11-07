import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useMuted } from '../lib/sound'
import { getMeme } from '../data/memes'

const WING_TRACKS = {
  'avant-garde':          '/Elevator Music 2.mp3',
  'social-realism':       '/Elevator Music 3.mp3',
  'absolute-nonsense':    '/Elevator Music 4.mp3',
  'existential-dread':    '/Elevator Music 5.mp3',
}
const DEFAULT_TRACK = '/Elevator Music 1.mp3'

function trackForPath(pathname) {
  const wingMatch = pathname.match(/^\/wing\/(.+)$/)
  if (wingMatch) return WING_TRACKS[wingMatch[1]] ?? DEFAULT_TRACK
  const artifactMatch = pathname.match(/^\/artifact\/(.+)$/)
  if (artifactMatch) {
    const meme = getMeme(artifactMatch[1])
    if (meme) return WING_TRACKS[meme.wing] ?? DEFAULT_TRACK
  }
  return DEFAULT_TRACK
}

function fadeIn(audio) {
  if (audio.volume < 0.33) {
    audio.volume = Math.min(0.35, audio.volume + 0.02)
    setTimeout(() => fadeIn(audio), 50)
  }
}

function fadeOut(audio, nextTrack, muted) {
  if (audio.volume > 0.02) {
    audio.volume = Math.max(0, audio.volume - 0.05)
    setTimeout(() => fadeOut(audio, nextTrack, muted), 50)
  } else {
    audio.pause()
    audio.src = nextTrack
    audio.volume = 0
    if (!muted) {
      audio.play().catch(() => {})
      fadeIn(audio)
    }
  }
}

export default function BgMusic({ started }) {
  const location = useLocation()
  const muted = useMuted()
  const audioRef = useRef(null)
  const currentSrc = useRef(null)

  // Create audio element once
  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.volume = 0
    audioRef.current = audio
    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  // Start playing as soon as the user clicks Enter
  useEffect(() => {
    if (!started) return
    const audio = audioRef.current
    if (!audio) return
    const track = trackForPath(location.pathname)
    currentSrc.current = track
    audio.src = track
    audio.volume = 0
    if (!muted) {
      audio.play().catch(() => {})
      fadeIn(audio)
    }
  }, [started]) // eslint-disable-line react-hooks/exhaustive-deps

  // Switch track on route change (only after entered)
  useEffect(() => {
    if (!started) return
    const audio = audioRef.current
    if (!audio) return
    const track = trackForPath(location.pathname)
    if (currentSrc.current === track) return
    currentSrc.current = track
    if (!audio.paused) {
      fadeOut(audio, track, muted)
    } else {
      audio.src = track
      audio.volume = 0
      if (!muted) {
        audio.play().catch(() => {})
        fadeIn(audio)
      }
    }
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  // Respond to mute toggle
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (muted) {
      audio.pause()
    } else if (audio.src && started) {
      audio.play().catch(() => {})
      fadeIn(audio)
    }
  }, [muted]) // eslint-disable-line react-hooks/exhaustive-deps

  // Pause when a meme video plays, resume when it stops
  useEffect(() => {
    const onVideoPause = () => {
      const audio = audioRef.current
      if (!audio || muted) return
      audio.play().catch(() => {})
      fadeIn(audio)
    }
    const onVideoPlay = () => {
      const audio = audioRef.current
      if (!audio) return
      audio.pause()
    }
    window.addEventListener('bg-music-pause',  onVideoPlay)
    window.addEventListener('bg-music-resume', onVideoPause)
    return () => {
      window.removeEventListener('bg-music-pause',  onVideoPlay)
      window.removeEventListener('bg-music-resume', onVideoPause)
    }
  }, [muted]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
