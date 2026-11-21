import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import { steps } from '../data/site'

export default function HowItWorks() {
  const timelineRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = timelineRef.current
    if (!node) return
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [])

  return (
    <section id="how-it-works" className="section how">
      <div className="container">
        <Reveal variant="blur" className="section-head">
          <span className="eyebrow">06 · The process</span>
          <h2 className="section-title">
            Three steps. <em className="accent-serif">Done.</em>
          </h2>
          <p className="section-sub">
            Straightforward by design — no complicated forms, no guesswork.
          </p>
        </Reveal>

        <div
          className={`timeline ${visible ? 'is-visible' : ''}`}
          ref={timelineRef}
        >
          <div className="timeline__rail" aria-hidden="true">
            <div className="timeline__progress" />
          </div>

          {steps.map((step, i) => (
            <div className="timeline__step" key={step.title}>
              <div className="timeline__dot">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="timeline__card">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}