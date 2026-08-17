import { useRef, useState } from 'react'

export default function MusicControl() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [errored, setErrored] = useState(false)

  function toggle() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setErrored(true))
    }
  }

  return (
    <div style={{ position: 'fixed', right: '1.1rem', bottom: '1.1rem', zIndex: 70 }}>
      <audio ref={audioRef} src="/audio/music.mp3" loop preload="none" onError={() => setErrored(true)} />
      <button
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={errored ? 'Add music.mp3 to /public/audio' : undefined}
        style={{
          width: 42,
          height: 42,
          borderRadius: '50%',
          background: 'rgba(18,30,24,0.55)',
          border: '1px solid rgba(159,179,165,0.28)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.3s ease, background 0.3s ease',
        }}
      >
        {playing ? (
          <span style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 13 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 2.5,
                  background: 'var(--sage)',
                  borderRadius: 2,
                  animation: `eq 0.9s ease-in-out ${i * 0.15}s infinite`,
                }}
              />
            ))}
          </span>
        ) : (
          <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
            <path d="M1 1L11 7L1 13V1Z" fill="var(--parchment-dim)" />
          </svg>
        )}
      </button>
      <style>{`
        @keyframes eq {
          0%, 100% { height: 4px; }
          50% { height: 13px; }
        }
      `}</style>
    </div>
  )
}
