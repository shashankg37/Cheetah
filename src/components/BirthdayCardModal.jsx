import { useEffect } from 'react'
import './BirthdayCardModal.css'

function CornerFloral({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main peony/rose blossom */}
      <g transform="translate(34, 34)">
        <circle cx="0" cy="0" r="18" fill="#f7d5de" stroke="#b3884d" strokeWidth="1.1" />
        <path
          d="M-12 -6 C-6 -18, 10 -18, 14 -6 C18 6, 8 16, -4 14 C-14 12, -16 2, -12 -6 Z"
          fill="#fbe3e9"
          stroke="#b3884d"
          strokeWidth="1"
        />
        <path
          d="M-7 -3 C-3 -10, 6 -10, 8 -2 C10 5, 3 10, -3 8 C-8 6, -9 0, -7 -3 Z"
          fill="#f4c4d0"
          stroke="#a67c44"
          strokeWidth="0.9"
        />
        <circle cx="0" cy="0" r="3" fill="#c9a25e" opacity="0.75" />
      </g>

      {/* Secondary blossom */}
      <g transform="translate(72, 22) scale(0.65)">
        <circle cx="0" cy="0" r="16" fill="#fce8ed" stroke="#b3884d" strokeWidth="1.2" />
        <path
          d="M-8 -4 C-3 -12, 8 -11, 10 -2 C11 6, 3 12, -4 9 C-10 7, -10 0, -8 -4 Z"
          fill="#f7d5de"
          stroke="#a67c44"
          strokeWidth="1"
        />
        <circle cx="0" cy="0" r="3.2" fill="#c9a25e" />
      </g>

      {/* Side blossom */}
      <g transform="translate(20, 72) scale(0.6)">
        <circle cx="0" cy="0" r="15" fill="#fff3f6" stroke="#b3884d" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="5" fill="#f6ced8" stroke="#a67c44" strokeWidth="1" />
        <circle cx="0" cy="0" r="2" fill="#c9a25e" />
      </g>

      {/* Delicate leaves & stems */}
      <path
        d="M12 12 C38 14, 72 12, 114 8"
        stroke="#b3884d"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M12 12 C14 42, 12 76, 8 114"
        stroke="#b3884d"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M84 11 C92 4, 100 5, 104 10 C98 15, 90 15, 84 11 Z"
        fill="#e8d6b8"
        fillOpacity="0.45"
        stroke="#b3884d"
        strokeWidth="0.9"
      />
      <path
        d="M11 84 C4 92, 5 100, 10 104 C15 98, 15 90, 11 84 Z"
        fill="#e8d6b8"
        fillOpacity="0.45"
        stroke="#b3884d"
        strokeWidth="0.9"
      />
      <path
        d="M50 48 C58 44, 65 48, 66 56 C58 58, 52 55, 50 48 Z"
        fill="#e8d6b8"
        fillOpacity="0.4"
        stroke="#b3884d"
        strokeWidth="0.9"
      />

      {/* Tiny 4-point gold stars */}
      <path
        d="M108 24 L110 29 L115 31 L110 33 L108 38 L106 33 L101 31 L106 29 Z"
        fill="#c9a25e"
      />
      <path
        d="M31 103 L32.5 107 L36.5 108.5 L32.5 110 L31 114 L29.5 110 L25.5 108.5 L29.5 107 Z"
        fill="#c9a25e"
      />
      <circle cx="94" cy="40" r="1.5" fill="#c9a25e" />
      <circle cx="42" cy="92" r="1.5" fill="#c9a25e" />
    </svg>
  )
}

export default function BirthdayCardModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="bday-card-overlay"
      onClick={(event) => { if (event.target === event.currentTarget) onClose?.() }}
      role="dialog"
      aria-modal="true"
      aria-label="Birthday card"
    >
      <div className="bday-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="bday-card-close"
          onClick={onClose}
          aria-label="Close card"
        >
          &times;
        </button>

        {/* Subtle sparkle specks on watercolor background */}
        <svg className="bday-sparkles" viewBox="0 0 800 500" aria-hidden="true">
          <circle cx="145" cy="165" r="1.6" fill="#ffffff" opacity="0.85" />
          <circle cx="660" cy="135" r="1.4" fill="#ffffff" opacity="0.8" />
          <circle cx="620" cy="390" r="1.8" fill="#ffffff" opacity="0.85" />
          <circle cx="175" cy="405" r="1.5" fill="#ffffff" opacity="0.75" />
          <circle cx="400" cy="64" r="1.2" fill="#d4af76" opacity="0.5" />
          <circle cx="400" cy="452" r="1.2" fill="#d4af76" opacity="0.5" />
        </svg>

        <div className="bday-card-inner">
          <CornerFloral className="bday-corner-floral bday-corner-floral--tl" />
          <CornerFloral className="bday-corner-floral bday-corner-floral--tr" />
          <CornerFloral className="bday-corner-floral bday-corner-floral--bl" />
          <CornerFloral className="bday-corner-floral bday-corner-floral--br" />

          <div className="bday-card-body">
            <div className="bday-card-message" aria-label="Birthday card message">
              <span className="bday-message-sparkle" aria-hidden="true">✦</span>
              <h2>Happy, happy, happy, happy birthday, Pragna!</h2>
              <p>I&apos;m wishing you the happiest birthday. I want you to be always happy. I am your biggest well-wisher. Bacche ho tum mere, laadli. Don&apos;t forget, I might not be in your happy moments, but whenever you make one call in the sorrows, I&apos;ll always be standing behind you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
