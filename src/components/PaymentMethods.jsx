import Reveal from './Reveal'
import Marquee from './Marquee'
import { paymentMethods } from '../data/site'

function PayChip({ method }) {
  return (
    <div className="pay-chip" style={{ '--brand': method.color }}>
      <span className="pay-chip__badge" aria-hidden="true">
        {method.mark}
      </span>
      <div>
        <strong>{method.name}</strong>
        <small>{method.note}</small>
      </div>
    </div>
  )
}

export default function PaymentMethods() {
  const rowA = paymentMethods.slice(0, 4)
  const rowB = paymentMethods.slice(4)

  return (
    <section id="payments" className="section payments">
      <div className="container">
        <Reveal variant="blur" className="section-head">
          <span className="eyebrow">04 · Accepted channels</span>
          <h2 className="section-title">
            Every method <em className="accent-serif">you need.</em>
          </h2>
          <p className="section-sub">
            Local mobile money, cash agents and major cryptocurrencies — with
            your agent confirming the right option for each transaction.
          </p>
        </Reveal>
      </div>

      <div className="pay-tickers">
        <Marquee speed={38}>
          {rowA.map((m) => <PayChip key={m.name} method={m} />)}
        </Marquee>
        <Marquee speed={45} reverse>
          {rowB.map((m) => <PayChip key={m.name} method={m} />)}
        </Marquee>
      </div>

      <div className="container">
        <Reveal delay={100}>
          <p className="payments__note">
            Availability of each method can change. Always confirm the current
            channel and instructions with your agent before sending funds.
          </p>
        </Reveal>
      </div>
    </section>
  )
}