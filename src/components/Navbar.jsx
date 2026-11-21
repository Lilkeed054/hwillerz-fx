import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { navLinks, WHATSAPP_PRIMARY } from '../data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-pill">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">H</span>
          <span className="brand__name">
            Hwillerz <em>FX</em>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="btn btn--primary btn--sm nav-cta"
            href={WHATSAPP_PRIMARY}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} />
            Get in touch
          </a>
          <button
            className="nav-toggle"
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`nav-drawer ${open ? 'is-open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a
          className="btn btn--primary"
          href={WHATSAPP_PRIMARY}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          <MessageCircle size={15} />
          Chat on WhatsApp
        </a>
      </div>
    </header>
  )
}