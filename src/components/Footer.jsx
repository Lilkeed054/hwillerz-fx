import { MessageCircle, Phone, Instagram } from 'lucide-react'
import { navLinks, contacts, paymentMethods, socials } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__head">
          <div className="footer__wordmark">
            Hwillerz <em>FX</em>
          </div>
          <p className="footer__tagline">
            Payments for the modern forex trader — clear, guided and personal.
          </p>
        </div>

        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <p className="footer__blurb">
              Hwillerz FX Payment Agent is a Zimbabwean payment assistance
              service for forex traders. We help clients deposit, withdraw and
              transact across supported channels.
            </p>
            <div className="footer__socials">
              {socials.map((s) => (
                <a
                  key={s.handle}
                  className="social social--dark"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={15} />
                  {s.handle}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4>Navigate</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              {contacts.map((c) => (
                <li key={c.phone}>
                  <a href={`tel:${c.tel}`}>
                    <Phone size={13} /> {c.phone}
                  </a>
                </li>
              ))}
              {contacts.map((c) => (
                <li key={`wa-${c.phone}`}>
                  <a href={c.whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle size={13} /> WhatsApp {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Payments</h4>
            <ul className="footer__methods">
              {paymentMethods.slice(0, 7).map((m) => (
                <li key={m.name}>{m.name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Hwillerz FX Payment Agent. All rights reserved.
          </p>
          <p className="footer__disclaimer">
            <strong>Disclaimer:</strong> Hwillerz FX Payment Agent is an
            independent payment assistance service. We are not a bank, a
            licensed deposit-taking institution or a forex broker, and we do not
            provide investment advice or trading services. We do not hold client
            funds. All transactions are subject to confirmation and the
            requirements of the relevant payment provider. Trading forex and
            cryptocurrencies carries risk; always verify details directly with us
            before sending any funds.
          </p>

          <p className="footer__credit">
            Website designed &amp; developed by{' '}
            <span className="footer__credit-name">Lumen Works</span>
          </p>
        </div>
      </div>
    </footer>
  )
}