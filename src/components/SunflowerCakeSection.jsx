import { useEffect, useRef, useState } from 'react'
import BirthdayCardModal from './BirthdayCardModal'
import './SunflowerCakeSection.css'

const CAKE_IMG_SRC = '/sunflower_cake_transparent.png'

const FLAME_POSITIONS = [
  { left: '36.76%', top: '8.16%', smokeTop: '6.96%' },
  { left: '51.35%', top: '9.27%', smokeTop: '8.07%' },
  { left: '64.63%', top: '8.4%', smokeTop: '7.2%' },
]

export default function SunflowerCakeSection({ onCardClose }) {
  const cakeSceneRef = useRef(null)
  const knifeDragRef = useRef(null)
  const cardTimerRef = useRef(null)

  const [isCut, setIsCut] = useState(false)
  const [knifePosition, setKnifePosition] = useState({ x: 100, y: 52 })
  const [isKnifeDragging, setIsKnifeDragging] = useState(false)
  const [candlesOut, setCandlesOut] = useState(false)
  const [smokeTick, setSmokeTick] = useState(0)
  const [showCard, setShowCard] = useState(false)

  useEffect(() => {
    return () => { if (cardTimerRef.current) clearTimeout(cardTimerRef.current) }
  }, [])

  const toggleCandles = () => {
    if (isCut) return
    setCandlesOut((prev) => {
      const next = !prev
      if (next) setSmokeTick((t) => t + 1)
      return next
    })
  }

  const cutCake = () => {
    if (isCut) {
      if (cardTimerRef.current) clearTimeout(cardTimerRef.current)
      setShowCard(false)
      setIsCut(false)
      return
    }
    setIsCut(true)
    cardTimerRef.current = setTimeout(() => setShowCard(true), 950)
  }

  const startKnifeDrag = (event) => {
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    knifeDragRef.current = { startX: event.clientX, startY: event.clientY, moved: false }
    setIsKnifeDragging(true)
  }

  const moveKnife = (event) => {
    const drag = knifeDragRef.current
    const scene = cakeSceneRef.current
    if (!drag || !scene) return
    const rect = scene.getBoundingClientRect()
    const x = Math.max(0, Math.min(108, ((event.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(8, Math.min(88, ((event.clientY - rect.top) / rect.height) * 100))
    drag.moved ||= Math.abs(event.clientX - drag.startX) > 12
    setKnifePosition({ x, y })
  }

  const finishKnifeDrag = (event) => {
    const drag = knifeDragRef.current
    if (!drag) return
    const scene = cakeSceneRef.current
    const rect = scene?.getBoundingClientRect()
    const dx = event.clientX - drag.startX
    const dy = Math.abs(event.clientY - drag.startY)
    const crossedCake = drag.moved && Math.abs(dx) > (rect?.width ?? 0) * 0.28 && dy < (rect?.height ?? 0) * 0.3
    knifeDragRef.current = null
    setIsKnifeDragging(false)
    setKnifePosition({ x: 100, y: 52 })
    if (crossedCake) cutCake()
  }

  return (
    <section className="cake-section" aria-label="Sunflower birthday cake">
      <div className="cake-widget">
        <div
          className={`cake-aura ${candlesOut ? 'dimmed' : ''}`}
          aria-hidden="true"
        />

        <div
          ref={cakeSceneRef}
          className={`cake-scene ${isCut ? 'is-split' : ''}`}
        >
          <img
            className="cake-layer cake-whole"
            src={CAKE_IMG_SRC}
            alt="Two-tier sunflower birthday cake with three lit candles"
          />
          <img
            className="cake-layer cake-half cake-half-left"
            src={CAKE_IMG_SRC}
            alt=""
            aria-hidden="true"
          />
          <img
            className="cake-layer cake-half cake-half-right"
            src={CAKE_IMG_SRC}
            alt=""
            aria-hidden="true"
          />

          <button
            type="button"
            className={`cake-knife ${isKnifeDragging ? 'dragging' : ''}`}
            style={{ left: `${knifePosition.x}%`, top: `${knifePosition.y}%` }}
            aria-label={isCut ? 'Drag knife across the cake to cut again' : 'Drag knife across the cake to cut it'}
            onPointerDown={startKnifeDrag}
            onPointerMove={moveKnife}
            onPointerUp={finishKnifeDrag}
            onPointerCancel={finishKnifeDrag}
          >
            <svg viewBox="0 0 120 42" aria-hidden="true">
              <path className="knife-blade" d="M8 18h74l28 8-28 8H8z" />
              <path className="knife-handle" d="M8 17h26v18H8c-5 0-8-4-8-9s3-9 8-9Z" />
              <path className="knife-rivet" d="M11 23a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
            </svg>
          </button>

          <div className={`cake-flames-layer ${candlesOut ? 'candles-out' : ''}`}>
            {FLAME_POSITIONS.map((pos, idx) => (
              <div
                key={`glow-${idx}`}
                className="cake-flame-glow"
                style={{ left: pos.left, top: pos.top }}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleCandles()
                }}
              />
            ))}

            {FLAME_POSITIONS.map((pos, idx) => (
              <div
                key={`ext-${idx}`}
                className="cake-flame-extinguish"
                style={{ left: pos.left, top: pos.top }}
              />
            ))}

            {FLAME_POSITIONS.map((pos, idx) => (
              <div
                key={`smoke-${idx}-${smokeTick}`}
                className={`cake-smoke-wisp ${candlesOut ? 'rising' : ''}`}
                style={{
                  left: pos.left,
                  top: pos.smokeTop,
                  animationDelay: candlesOut ? `${idx * 90}ms` : undefined,
                }}
              />
            ))}
          </div>
        </div>

        <div
          className={`cake-wish-banner ${isCut ? 'visible' : ''}`}
          aria-live="polite"
        >
          Make a Wish &mdash; Happy Birthday
        </div>

        <div className="cake-actions">
          {!isCut && (
            <button
              type="button"
              className="cake-secondary-btn"
              onClick={toggleCandles}
            >
              {candlesOut ? 'Relight Candles' : 'Blow Out Candles'}
            </button>
          )}
        </div>
      </div>

      <BirthdayCardModal isOpen={showCard} onClose={() => { setShowCard(false); onCardClose?.() }} />
    </section>
  )
}
