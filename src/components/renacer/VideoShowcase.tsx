'use client'

import React, { useRef, useState } from 'react'

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)

  const [hasStarted, setHasStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(40)

  const togglePlay = async () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        if (!hasStarted && video.currentTime > 0 && video.currentTime < 1) {
          video.currentTime = 0
        }
        await video.play()
        setHasStarted(true)
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current
    if (!video || !duration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1)
    video.currentTime = ratio * duration
    setCurrentTime(video.currentTime)
  }

  const handleProgressKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const video = videoRef.current
    if (!video || !duration) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      video.currentTime = Math.min(video.currentTime + 5, duration)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      video.currentTime = Math.max(video.currentTime - 5, 0)
    }
  }

  const handleFullscreen = async () => {
    const target = viewportRef.current
    if (!target) return
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await target.requestFullscreen()
      }
    } catch {
      // Fullscreen unavailable in current browser context
    }
  }

  const progressPercent = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0

  return (
    <div className="rn-video-stage">
      <div className="rn-video-viewport" ref={viewportRef}>
        <video
          ref={videoRef}
          className="rn-video-el"
          src="/assets/videos/web-preview-desbin.mp4#t=0.5"
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration
            if (Number.isFinite(d) && d > 0) setDuration(d)
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => {
            setHasStarted(true)
            setIsPlaying(true)
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />

        {!hasStarted && (
          <button
            type="button"
            className="rn-video-overlay"
            onClick={togglePlay}
            aria-label="Putar video pratinjau Desa Binaan FTI Untar 2027"
          >
            <span className="rn-video-play-circle">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={{ marginLeft: '2px' }}
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </span>
            <span className="rn-video-overlay-label">
              Putar cuplikan dokumentasi · {formatDuration(duration)}
            </span>
          </button>
        )}

        {hasStarted && (
          <div className={`rn-video-controls${!isPlaying ? ' is-visible' : ''}`}>
            <button
              type="button"
              className="rn-ctrl-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Jeda video' : 'Lanjutkan video'}
            >
              {isPlaying ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              )}
            </button>

            <div
              className="rn-video-progress"
              role="slider"
              tabIndex={0}
              aria-label="Posisi pemutaran video"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleSeek}
              onKeyDown={handleProgressKeyDown}
            >
              <div className="rn-video-track">
                <div className="rn-video-fill" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>

            <span className="rn-video-time">
              {formatDuration(currentTime)} / {formatDuration(duration)}
            </span>

            <button
              type="button"
              className="rn-ctrl-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
            >
              {isMuted ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <line x1="22" y1="9" x2="16" y2="15" />
                  <line x1="16" y1="9" x2="22" y2="15" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="rn-ctrl-btn"
              onClick={handleFullscreen}
              aria-label="Layar penuh"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
