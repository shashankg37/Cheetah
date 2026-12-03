import { useState } from 'react'
import mitochondriaImg from '../assets/mitochondria.png'
import './MitochondriaGateway.css'

const NO_HINTS = [
  'Are you sure? Try clicking Yes.',
  'Wrong answer — try again!',
  'Nice try, you definitely missed me.',
]

export default function MitochondriaGateway({ onProceed }) {
  const [exiting, setExiting] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [shaking, setShaking] = useState(false)

  const handleYes = () => {
    if (exiting) return
    setExiting(true)
    setTimeout(() => {
      onProceed?.()
    }, 440)
  }

  const handleNo = () => {
    setNoCount((c) => c + 1)
    setShaking(false)
    requestAnimationFrame(() => {
      setShaking(true)
    })
  }

  const classes = [
    'mito-gateway',
    exiting ? 'mito-gateway--exiting' : '',
    shaking ? 'mito-gateway--shake' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section
      className={classes}
      onAnimationEnd={(e) => {
        if (e.animationName === 'mitoShake') {
          setShaking(false)
        }
      }}
      aria-label="Welcome question"
    >
      <div className="mito-visual">
        <img
          src={mitochondriaImg}
          alt=""
          className="mito-image"
          draggable={false}
        />

        <div className="mito-content">
          <h1 className="mito-question">Did you miss me?</h1>

          <div className="mito-actions">
            <button
              type="button"
              className="mito-btn mito-btn--yes"
              onClick={handleYes}
            >
              Yes
            </button>
            <button
              type="button"
              className="mito-btn mito-btn--no"
              onClick={handleNo}
            >
              No
            </button>
          </div>

          {noCount > 0 && (
            <p className="mito-hint">
              {NO_HINTS[(noCount - 1) % NO_HINTS.length]}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
