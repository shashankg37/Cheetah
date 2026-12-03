import { useEffect, useState } from 'react'
import './FinalOnePage.css'

const NAME = 'PRAGNA'
const LETTERS = {
  A: ['0011100', '0110110', '1100011', '1100011', '1111111', '1100011', '1100011'],
  B: ['11110', '11011', '11011', '11110', '11011', '11011', '11110'],
  C: ['01111', '11000', '11000', '11000', '11000', '11000', '01111'],
  D: ['11110', '11011', '11011', '11011', '11011', '11011', '11110'],
  E: ['11111', '11000', '11000', '11110', '11000', '11000', '11111'],
  F: ['11111', '11000', '11000', '11110', '11000', '11000', '11000'],
  G: ['01111', '11000', '11000', '11011', '11011', '11011', '01111'],
  H: ['11011', '11011', '11011', '11111', '11011', '11011', '11011'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00011', '00011', '00011', '11011', '11011', '01110'],
  K: ['11011', '11011', '11110', '11100', '11110', '11011', '11011'],
  L: ['11000', '11000', '11000', '11000', '11000', '11000', '11111'],
  M: ['1100011', '1110111', '1111111', '1101011', '1100011', '1100011', '1100011'],
  N: ['1100011', '1110011', '1111011', '1101111', '1100111', '1100011', '1100011'],
  O: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'],
  P: ['11110', '11011', '11011', '11110', '11000', '11000', '11000'],
  Q: ['01110', '11011', '11011', '11011', '11111', '01110', '00011'],
  R: ['11110', '11011', '11011', '11110', '11100', '11010', '11011'],
  S: ['01111', '11000', '11000', '01110', '00011', '00011', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['11011', '11011', '11011', '11011', '11011', '11011', '01110'],
  V: ['11011', '11011', '11011', '11011', '11011', '01110', '00100'],
  W: ['1100011', '1100011', '1100011', '1101011', '1111111', '1110111', '1100011'],
  X: ['11011', '11011', '01110', '00100', '01110', '11011', '11011'],
  Y: ['11011', '11011', '01110', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00011', '00110', '01100', '11000', '11000', '11111'],
}

function buildLetters(name) {
  return [...name].map((letter, index) => {
    const pattern = LETTERS[letter]
    if (!pattern) return null
    const height = pattern.length
    const width = pattern[0].length
    const cells = []
    pattern.forEach((row, y) => {
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] === '1') cells.push({
          x,
          y,
        })
      }
    })
    return { letter, index, width, height, cells }
  }).filter(Boolean)
}

export default function FinalOnePage() {
  const [phase, setPhase] = useState('blackout')
  const letters = buildLetters(NAME)

  useEffect(() => {
    const revealTimer = window.setTimeout(() => setPhase('open'), 2000)
    const closeTimer = window.setTimeout(() => setPhase('closing'), 5800)
    const nameTimer = window.setTimeout(() => setPhase('name'), 7350)

    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(closeTimer)
      window.clearTimeout(nameTimer)
    }
  }, [])

  return (
    <main className={`final-one final-one--${phase}`} aria-label="A sunflower surprise">
      {(phase === 'open' || phase === 'closing') && (
        <div className="final-one-image" role="img" aria-label="A strip of golden sunflowers framed by torn white paper">
          {Array.from({ length: 8 }, (_, index) => (
            <span className="final-one-panel" key={index} style={{ '--panel': index }} aria-hidden="true" />
          ))}
        </div>
      )}
      {phase === 'name' && NAME && (
        <div className="final-one-name" role="img" aria-label={`The name ${NAME}, formed from sunflowers`}>
          {letters.map(({ index: letterIndex, letter, width, height, cells }) => {
            return (
              <span
                className="final-one-letter"
                key={`${letter}-${letterIndex}`}
                style={{ '--letter': letterIndex, '--letter-width': width, '--letter-height': height, '--letter-cells': cells.length, '--pen-x': `${(cells.at(-1)?.x / width) * 100}%`, '--pen-y': `${(cells.at(-1)?.y / height) * 100}%` }}
                aria-hidden="true"
              >
                {cells.map(({ x, y }, flowerIndex) => (
                  <span
                    className="final-one-flower"
                    key={`${x}-${y}`}
                    style={{ '--x': x, '--y': y, '--flower': flowerIndex }}
                  />
                ))}
              </span>
            )
          })}
        </div>
      )}
    </main>
  )
}
