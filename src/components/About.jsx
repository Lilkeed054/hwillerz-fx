import { useEffect, useRef, useState } from 'react'
import { Check, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { stats } from '../data/site'

const highlights = [
  'Guidance on forex deposits and withdrawals',
  'Support with mobile money, cash agents and crypto',
  'Clear confirmation before any transaction',
  'Direct contact with your agent on WhatsApp',
]

function Stat({ value, suffix, label, delay = 0 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setDisplay(value); return }

    let raf = 0
    let started = false

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true
        const start = performance.now()
        const duration = 1400
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setDisplay(Math.round(value * eased))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })

    io.observe(node)
    return () => {
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <div className="stat" ref={ref} style={{ transitionDelay: `${delay}ms` }}>
      <div className="stat__value">
        {display}
        <span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        <Reveal variant="blur" className="about__copy">
          <span className="eyebrow">02 · About Hwillerz FX</span>
          <h2 className="section-title">
            A payment agent built around{' '}
            <em className="accent-serif">trust and clarity.</em>
          </h2>
          <p className="section-sub">
            Hwillerz FX Payment Agent is a Zimbabwean payment assistance service
            for forex traders. We help clients fund and withdraw from their
            trading accounts by guiding them through the available local and
            digital payment channels — clearly, professionally and without the
            guesswork.
          </p>
          <p className="section-sub">
            We are not a broker and we do not provide investment advice. We
            simply make the payment side of trading easier to manage.
          </p>

          <ul className="checklist">
            {highlights.map((item) => (
              <li key={item}>
                <span className="checklist__tick">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a className="btn btn--ghost" href="#services">
            Explore services
            <ArrowRight size={15} className="btn__arrow" />
          </a>
        </Reveal>

        <Reveal variant="blur" delay={120} className="about__stats">
          {stats.map((s, i) => (
            <Stat
              key={s.label}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              delay={i * 100}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}