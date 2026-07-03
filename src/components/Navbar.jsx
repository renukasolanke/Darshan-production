import { useState, useEffect } from 'react';
import './navbar.css';

const links = ['Home', 'Movies', 'Nataks', 'About Us', 'Ventures', 'Founder', 'Contact', 'Get In Touch'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__main">
        <div className="container navbar__main-inner">
          <a
            href="#home"
            className="navbar__logo"
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '14px', textDecoration: 'none' }}
          >
            <span
              className="navbar__logo-circle"
              style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: '#000', border: '2px solid var(--gold)' }}
            >
              <img src="/logo/logo.png" alt="Darshan Production Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </span>
            <span className="navbar__logo-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
              <strong style={{ display: 'block', fontSize: '18px', color: 'var(--cream)', fontWeight: 700 }}>DARSHAN</strong>
              <em style={{ display: 'block', fontStyle: 'normal', fontSize: '11px', color: 'var(--gold)', letterSpacing: '0.15em' }}>PRODUCTION</em>
              <small style={{ display: 'block', fontSize: '10px', color: 'var(--grey)', marginTop: '3px' }}>Stories That Inspire</small>
            </span>
          </a>

          <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
            {/* Close (X) button — only visible inside the mobile dropdown via CSS */}
            <button
              className="navbar__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>

            {links.map((l, i) => {
              const isCta = l === 'Get In Touch';
              const href = isCta ? '#contact' : `#${l.toLowerCase().replace(/\s/g, '')}`;
              return (
                <a
                  key={l}
                  href={href}
                  className={
                    isCta
                      ? 'btn btn-outline navbar__cta'
                      : i === 0
                      ? 'active'
                      : ''
                  }
                  onClick={() => setOpen(false)}
                >
                  {l}
                </a>
              );
            })}
          </nav>

          <button
            className={`navbar__burger ${open ? 'navbar__burger--active' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}