import { useState } from 'react'
import './AdventurePage.css'

const QUESTIONS = [
  { question: 'WHATS OUR FAVORITE DESSERT?', answer: 'rasmalai' },
  { question: 'WHATS MY FAVORITE NAME OF YOURS?', answer: 'praggmalai' },
  { question: 'MA KA LAADLE MEOWWWWW?', answer: 'ghop ghop ghop' },
]

export default function AdventurePage({ onComplete }) {
  const [started, setStarted] = useState(false)
  const [answers, setAnswers] = useState(['', '', ''])
  const [answerError, setAnswerError] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)

  const updateAnswer = (index, value) => {
    setAnswers((current) => current.map((answer, item) => item === index ? value : answer))
    setAnswerError(false)
  }

  const submit = (event) => {
    event.preventDefault()
    const normalize = (value) => value.trim().replace(/\s+/g, ' ').toLocaleLowerCase()
    const isCorrect = normalize(answers[questionIndex]) === normalize(QUESTIONS[questionIndex].answer)
    setAnswerError(!isCorrect)
    if (!isCorrect) return
    if (questionIndex === QUESTIONS.length - 1) {
      onComplete?.(answers.map((answer) => answer.trim()))
      return
    }
    setQuestionIndex((current) => current + 1)
  }

  return (
    <section className={`adventure-page ${started ? 'is-questioning' : ''}`} aria-labelledby="adventure-title">
      <div className="adventure-copy">
        <span className="adventure-kicker">A LITTLE DETOUR INTO THE UNKNOWN</span>
        {!started ? (
          <div className="adventure-intro">
            <p className="adventure-eyebrow">READY FOR A PLOT TWIST?</p>
            <h1 id="adventure-title">Wanna experience <em>crazy?</em></h1>
            <p className="adventure-subtitle">Answer these questions to unlock it.</p>
            <button type="button" className="adventure-start" onClick={() => setStarted(true)}><span>Start</span><span className="adventure-start-arrow" aria-hidden="true">↗</span></button>
            <span className="adventure-hint">YOUR NEXT CHAPTER IS ONE CLICK AWAY</span>
          </div>
        ) : (
          <form className="adventure-form" onSubmit={submit}>
            <p className="adventure-eyebrow">QUESTION 0{questionIndex + 1} OF 0{QUESTIONS.length}</p>
            <h1 id="adventure-title">Who deserves <em>the spotlight?</em></h1>
            <div className="adventure-fields">
              <label className="adventure-field" key={QUESTIONS[questionIndex].question}>
                <span className="adventure-field-label">{QUESTIONS[questionIndex].question}</span>
                <input type="text" autoComplete="off" value={answers[questionIndex]} onChange={(event) => updateAnswer(questionIndex, event.target.value)} placeholder="Your answer…" required aria-label={QUESTIONS[questionIndex].question} autoFocus />
              </label>
            </div>
            {answerError && <p className="adventure-answer-error" role="alert">That answer doesn’t match. Try again.</p>}
            <button type="submit" className="adventure-start adventure-submit"><span>{questionIndex === QUESTIONS.length - 1 ? 'Unlock' : 'Next'}</span><span className="adventure-start-arrow" aria-hidden="true">↗</span></button>
          </form>
        )}
      </div>
      <div className="adventure-art" aria-hidden="true">
        <img src="/adventure-hero.png" alt="" />
      </div>
    </section>
  )
}
