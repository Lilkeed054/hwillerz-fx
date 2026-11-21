import { Check, MessageCircle } from 'lucide-react'
import Reveal from './Reveal'
import { brokers, WHATSAPP_PRIMARY } from '../data/site'

export default function BrokerSupport() {
  return (
    <section id="brokers" className="section brokers">
      <div className="container">
        <Reveal variant="blur" className="broker-card">
          <div className="broker-card__left">
            <span className="eyebrow">05 · Broker support</span>
            <h2 className="section-title">
              Every broker, <em className="accent-serif">covered.</em>
            </h2>
            <p className="section-sub">
              We assist with deposits and withdrawals for{' '}
              <strong>any forex broker</strong> — not just the ones below. If
              yours isn&apos;t listed, it makes no difference, just send us the
              name.
            </p>

            <a
              className="btn btn--primary"
              href={WHATSAPP_PRIMARY}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              Confirm your broker
            </a>
          </div>

          <div className="broker-card__right">
            <span className="broker-card__label">Popular right now</span>
            <ul className="broker-list">
              {brokers.map((broker) => (
                <li key={broker.id} className="broker-row">
                  <span className="broker-row__check">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="broker-row__name">{broker.name}</span>
                  <span className="broker-row__status">Supported</span>
                </li>
              ))}
              <li className="broker-row broker-row--more">
                <span className="broker-row__check broker-row__check--ghost">
                  +
                </span>
                <span className="broker-row__name">…and every other broker</span>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}