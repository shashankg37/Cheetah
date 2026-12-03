import { useEffect, useState } from 'react'
import './HallOfFamePage.css'

const DEFAULT_NAMES = [
  'PATOOTIE',
  'PRAGMALAI',
  'LAADLI',
  'CHEETAH',
  'PRAGGCHONDRIA',
  'CLUTCHGODPRAGNA',
  'PADDU',
  'Baccha Boss',
]

export default function HallOfFamePage({ names = DEFAULT_NAMES, onNext }) {
  const [introDark, setIntroDark] = useState(true)
  const [lit, setLit] = useState(false)
  const [index, setIndex] = useState(-1)
  const [showGallery, setShowGallery] = useState(false)
  const safeNames = names?.length
    ? names.map((name) => name?.trim()).filter(Boolean)
    : DEFAULT_NAMES

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDark(false), 2600)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Enter' && !lit) {
        event.preventDefault()
        turnOn('left')
        return
      }
      if (event.key === 'Enter' && lit) {
        event.preventDefault()
        if (showGallery) return
        if (index === safeNames.length - 1) setShowGallery(true)
        else setIndex((value) => Math.min(value + 1, safeNames.length - 1))
        return
      }
      if (event.key === 'ArrowRight' && lit && !showGallery) {
        if (index === safeNames.length - 1) setShowGallery(true)
        else setIndex((value) => Math.min(value + 1, safeNames.length - 1))
      }
      if (event.key === 'ArrowLeft' && lit && showGallery) setShowGallery(false)
      else if (event.key === 'ArrowLeft' && lit) setIndex((value) => Math.max(value - 1, 0))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lit, safeNames.length, showGallery, index])

  const turnOn = (side) => {
    setLit(true)
    setIndex(side === 'left' ? 0 : Math.min(1, safeNames.length - 1))
  }

  return (
    <main className={`hof ${lit ? 'hof--lit' : ''} ${introDark ? 'hof--blackout' : ''}`} aria-label="Hall of Fame">
      <div className="hof-curtain hof-curtain--left" aria-hidden="true" />
      <div className="hof-curtain hof-curtain--right" aria-hidden="true" />
      <div className={`hof-stage ${lit ? 'hof-stage--walking' : ''}`} style={{ '--walk-step': index }} aria-hidden="true">
        <div className="hof-backwall"><div className="hof-sign">THE<br /><b>HALL OF FAME</b></div><div className="hof-arch" /></div>
        <div className="hof-wall hof-wall--left"><div className="hof-wall-panel" /><div className="hof-wall-panel" /><div className="hof-wall-panel" /><div className="hof-wall-sconce">✦</div></div>
        <div className="hof-wall hof-wall--right"><div className="hof-wall-panel" /><div className="hof-wall-panel" /><div className="hof-wall-panel" /><div className="hof-wall-sconce">✦</div></div>
        <div className="hof-floor"><div className="hof-carpet" /><div className="hof-carpet-glint" /></div>
        <div className="hof-spot hof-spot--left" /><div className="hof-spot hof-spot--right" />
        <div className="hof-podium hof-podium--left"><span>✦</span></div><div className="hof-podium hof-podium--right"><span>✦</span></div>
        <div className="hof-stanchions" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
      </div>

      <div className={`hof-veil ${introDark ? 'is-dark' : ''} ${lit ? 'hof-veil--walking' : ''}`} aria-hidden="true" />
      {!introDark && !lit && (
        <section className="hof-invitation" aria-label="Grand entrance">
          <span className="hof-overline">THE NIGHT IS YOURS</span>
          <h1>Ready for your<br /><em>grand entrance?</em></h1>
          <p>Press Enter to begin.</p>
        </section>
      )}

      {lit && (
        <>
          <header className="hof-header"><span>✦ &nbsp; TONIGHT, WE CELEBRATE YOU &nbsp; ✦</span><b>HALL OF FAME</b></header>
          {!showGallery ? <section className={`hof-reveal hof-reveal--${index % 2 === 0 ? 'left' : 'right'}`} aria-live="polite">
            <span className="hof-reveal-number">{index + 1}</span>
            <h1 key={`${index}-${safeNames[index]}`}>{safeNames[index]}</h1>
            <p>One of a kind. Always unforgettable.</p>
          </section> : <section className="hof-gallery" aria-label="All eight honorees">
            {safeNames.map((name, cardIndex) => <article className={`hof-gallery-card hof-gallery-card--${cardIndex % 2 === 0 ? 'left' : 'right'}`} key={`${cardIndex}-${name}`}>
              <span>HONOREE NO. {String(cardIndex + 1).padStart(2, '0')}</span>
              <h2>{name}</h2>
              <i>✦ &nbsp; ✦ &nbsp; ✦</i>
            </article>)}
          </section>}
          {showGallery && <button type="button" className="hof-next-page" onClick={onNext}>Ready for final one.?</button>}
        </>
      )}
      <span className="hof-corner">A NIGHT TO REMEMBER <b>✦</b></span>
    </main>
  )
}
