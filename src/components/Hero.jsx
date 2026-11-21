import { useEffect, useRef } from 'react'
import {
  ArrowRight,
  ArrowDownToLine,
  ArrowUpFromLine,
  Landmark,
  Check,
  ShieldCheck,
  Zap,
  Headset,
} from 'lucide-react'
import Reveal from './Reveal'
import SplitText from './SplitText'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      el.style.setProperty('--mx', `${x}%`)
      el.style.setProperty('--my', `${y}%`)
    }

    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero__blob hero__blob--a" aria-hidden="true" />
      <div className="hero__blob hero__blob--b" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <Reveal>
            <span className="eyebrow">01 · Payments for serious traders</span>
          </Reveal>

          <h1 className="hero-title">
            <span className="hero-title__line">
              <SplitText delay={100}>Your trading payments,</SplitText>
            </span>
            <span className="hero-title__line hero-title__line--accent">
              <SplitText delay={900}>made simple.</SplitText>
            </span>
          </h1>

          <Reveal delay={400}>
            <p className="hero__sub">
              Your trusted payment partner for convenient forex deposits and
              withdrawals. Get assistance funding and withdrawing from supported
              trading brokers — guided by a real person, not a chatbot.
            </p>
          </Reveal>

          <Reveal delay={520}>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#contact">
                Make a deposit
                <ArrowRight size={16} className="btn__arrow" />
              </a>
              <a className="btn btn--ghost" href="#contact">
                Request a withdrawal
              </a>
            </div>
          </Reveal>

          <Reveal delay={620}>
            <ul className="hero__trust">
              <li><ShieldCheck size={15} /> Guided, secure transactions</li>
              <li><Zap size={15} /> Fast, direct responses</li>
              <li><Headset size={15} /> Personal agent support</li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={300} variant="scale" className="hero__visual">
          <div className="hero-bento-wrap">
            <div className="hero-bento">
              <div className="bento-tile bento-tile--wide">
                <div className="bento-tile__head">
                  <span className="bento-tile__icon">
                    <ArrowDownToLine size={15} />
                  </span>
                  <span className="bento-tile__tag">EcoCash</span>
                </div>
                <div className="bento-tile__title">Deposits</div>
                <div className="bento-tile__sub">Fund any broker account</div>
                <svg className="bento-tile__spark" viewBox="0 0 200 40" preserveAspectRatio="none">
                  <path
                    d="M0,30 L20,26 L40,28 L60,20 L80,22 L100,14 L120,18 L140,10 L160,14 L180,6 L200,10"
                    stroke="#60a5fa"
                    strokeWidth="1.8"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="bento-tile">
                <span className="bento-tile__icon">
                  <ArrowUpFromLine size={15} />
                </span>
                <div className="bento-tile__title">Withdrawals</div>
                <div className="bento-tile__sub">Crypto payout, cash in hand</div>
              </div>

              <div className="bento-tile">
                <span className="bento-tile__icon">
                  <Landmark size={15} />
                </span>
                <div className="bento-tile__title">All brokers</div>
                <div className="bento-tile__sub">Exness · Deriv · Weltrade…</div>
              </div>
            </div>

            <div className="hero-badge">
              <span className="hero-badge__check">
                <Check size={11} strokeWidth={3} />
              </span>
              500+ traders guided
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}