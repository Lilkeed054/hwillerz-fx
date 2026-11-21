import { Wallet, ArrowUpFromLine, Bitcoin, LifeBuoy } from 'lucide-react'
import Reveal from './Reveal'
import { services } from '../data/site'

const icons = { Wallet, ArrowUpFromLine, Bitcoin, LifeBuoy }

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal variant="blur" className="section-head">
          <span className="eyebrow">03 · What we do</span>
          <h2 className="section-title">
            Services built for <em className="accent-serif">serious traders.</em>
          </h2>
          <p className="section-sub">
            Practical payment support — handled personally, from first message
            to final confirmation.
          </p>
        </Reveal>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = icons[service.icon] || Wallet
            return (
              <Reveal key={service.title} variant="blur" delay={index * 80}>
                <article className="service">
                  <div className="service__top">
                    <span className="service__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="service__icon">
                      <Icon size={20} />
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service__rule" aria-hidden="true" />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}