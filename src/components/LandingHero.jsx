import './LandingHero.css'

export default function LandingHero() {
  return (
    <section className="landing-hero" aria-label="Birthday hero">
      <h1 className="hero-title hero-question">To whom?</h1>
      <div className="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero-scroll-arrow">↓</span>
      </div>
    </section>
  )
}
