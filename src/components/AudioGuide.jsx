import { useEffect, useState } from 'react'
import { Volume2, Square } from 'lucide-react'

// Reads the curator's abstract aloud using the browser's built-in voice
export default function AudioGuide({ text }) {
  const [speaking, setSpeaking] = useState(false)
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(
    () => () => {
      if (supported) window.speechSynthesis.cancel()
    },
    [supported],
  )

  if (!supported) return null

  const toggle = () => {
    const s = window.speechSynthesis
    if (speaking) {
      s.cancel()
      setSpeaking(false)
      return
    }
    const u = new SpeechSynthesisUtterance(text.replace(/^(EDIT ME|I-EDIT):\s*/i, ''))
    u.lang = 'en-US'
    u.rate = 0.95
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    s.cancel()
    s.speak(u)
    setSpeaking(true)
  }

  return (
    <button
      onClick={toggle}
      className="mt-5 inline-flex items-center gap-2 border border-sun px-4 py-2 text-xs uppercase tracking-widest text-sun transition hover:bg-sun hover:text-ink"
    >
      {speaking ? <Square size={14} /> : <Volume2 size={14} />}
      {speaking ? 'Stop audio guide' : 'Listen to audio guide'}
    </button>
  )
}
