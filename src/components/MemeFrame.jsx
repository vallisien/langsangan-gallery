import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'

const VIDEO_EXTS = /\.(mp4|webm|ogg|mov|m4v)$/i

export default function MemeFrame({ meme, className = '', playable = false }) {
  const [failed, setFailed] = useState(!meme.image)
  const isVideo = Boolean(meme.image?.match(VIDEO_EXTS))
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onPlay = () => {
      setPlaying(true)
      window.dispatchEvent(new CustomEvent('meme-video-play'))
    }
    const onPause = () => {
      setPlaying(false)
      window.dispatchEvent(new CustomEvent('meme-video-pause'))
    }
    const onEnded = () => {
      setPlaying(false)
      window.dispatchEvent(new CustomEvent('meme-video-pause'))
    }

    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onEnded)
    return () => {
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onEnded)
    }
  }, [isVideo, playable])

  const inner = () => {
    if (failed) {
      return (
        <div className="flex aspect-square items-center justify-center bg-ink/5 p-4 text-center">
          <span className="font-display italic text-ink/50">
            {meme.title}
            <span className="mt-2 block text-xs not-italic">(add image)</span>
          </span>
        </div>
      )
    }

    if (isVideo) {
      if (playable) {
        // Full interactive video on the artifact page
        return (
          <div className="relative">
            <video
              ref={videoRef}
              src={meme.image}
              controls
              onError={() => setFailed(true)}
              className="block h-auto w-full"
            />
            {!playing && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="rounded-full bg-ink/60 p-4 text-cream backdrop-blur-sm">
                  <Play size={32} fill="currentColor" />
                </span>
              </div>
            )}
          </div>
        )
      }

      // Non-playable preview on cards/wing pages — show video as a static poster
      return (
        <div className="relative">
          <video
            src={meme.image}
            muted
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            className="pointer-events-none block h-auto w-full"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-ink/20">
            <span className="rounded-full bg-ink/60 p-3 text-cream">
              <Play size={20} fill="currentColor" />
            </span>
          </div>
        </div>
      )
    }

    return (
      <img
        src={meme.image}
        alt={meme.title}
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    )
  }

  return (
    <div
      data-frame
      className={`border border-ink/20 bg-white p-3 shadow-[0_14px_30px_-12px_rgba(26,26,46,0.45)] sm:p-4 ${className}`}
    >
      <div className="border-2 border-ink/80 bg-cream p-2">
        {inner()}
      </div>
    </div>
  )
}
