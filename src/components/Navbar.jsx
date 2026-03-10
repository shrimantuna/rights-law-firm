'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Practice Areas', href: '/practice-areas' },
  { label: 'Our Team',       href: '/our-team' },
  { label: 'Testimonials',   href: '/testimonials' },
  { label: 'Legal Insights', href: '/legal-insights' },
  { label: 'Careers',        href: '/careers' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <style>{`
        /* ── Navbar wrapper ── */
        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 32px 80px;
          transition: padding 0.5s ease, background 0.5s ease, border-color 0.5s ease;
        }

        .nav.scrolled {
          padding: 20px 80px;
          background: rgba(247, 245, 240, 0.97);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(201, 168, 76, 0.25);
        }

        /* ── Logo ── */
        .nav-logo {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
          text-decoration: none;
        }

        .nav-logo-main {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 20px;
          font-weight: 300;
          letter-spacing: 6px;
          color: var(--cream);
          transition: color 0.4s;
        }

        .nav.scrolled .nav-logo-main {
          color: var(--navy);
        }

        .nav-logo-sub {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 200;
          letter-spacing: 6px;
          color: var(--gold);
          text-transform: uppercase;
          margin-top: 8px;
        }

        .nav-logo {
          text-decoration: none;
          display: block;
          transition: opacity 0.3s;
        }

        .nav-logo:hover {
          opacity: 0.85;
        }

        .nav-logo-svg {
          height: 52px;
          width: auto;
        }

         /* Default — white over dark hero */
        .logo-rights-text {
          fill: #F7F5F0;
          transition: fill 0.4s ease;
        }

        /* Scrolled — navy over cream background */
        .nav.scrolled .logo-rights-text {
          fill: #0A1628;
        }

        /* ── Desktop links ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 44px;
          list-style: none;
        }

        .nav-links a {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.75);
          text-decoration: none;
          position: relative;
          padding-bottom: 3px;
          transition: color 0.3s;
        }

        .nav.scrolled .nav-links a {
          color: var(--slate);
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: var(--gold);
          transition: width 0.3s ease;
        }

        .nav-links a:hover {
          color: var(--gold);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* ── CTA button ── */
        .nav-cta {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 13px 28px;
          text-decoration: none;
          border: 1px solid var(--gold);
          transition: background 0.3s, color 0.3s;
          white-space: nowrap;
        }

        .nav-cta:hover {
          background: var(--gold-light);
        }

        /* ── Hamburger (mobile) ── */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          background: none;
          border: none;
        }

        .nav-hamburger span {
          display: block;
          width: 24px;
          height: 1px;
          background: var(--cream);
          transition: all 0.3s ease;
        }

        .nav.scrolled .nav-hamburger span {
          background: var(--navy);
        }

        .nav-hamburger.open span:nth-child(1) {
          transform: translateY(6px) rotate(45deg);
        }
        .nav-hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .nav-hamburger.open span:nth-child(3) {
          transform: translateY(-6px) rotate(-45deg);
        }

        /* ── Mobile drawer ── */
        .nav-drawer {
          position: fixed;
          inset: 0;
          z-index: 190;
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 80px;
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.77, 0, 0.18, 1);
        }

        .nav-drawer.open {
          transform: translateX(0);
        }

        .nav-drawer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 32px;
          margin-bottom: 48px;
        }

        .nav-drawer-links a {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 40px;
          font-weight: 300;
          color: var(--cream);
          text-decoration: none;
          transition: color 0.3s;
          display: block;
        }

        .nav-drawer-links a:hover {
          color: var(--gold);
        }

        .nav-drawer-cta {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 16px 40px;
          text-decoration: none;
          display: inline-block;
          margin-top: 16px;
        }

        .nav-drawer-contact {
          margin-top: 60px;
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 40px;
        }

        .nav-drawer-contact p {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          letter-spacing: 3px;
          color: rgba(247,245,240,0.3);
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .nav-drawer-contact a {
          font-family: 'EB Garamond', serif;
          font-size: 20px;
          color: var(--cream);
          text-decoration: none;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .nav         { padding: 24px 40px; }
          .nav.scrolled { padding: 16px 40px; }
          .nav-links,
          .nav-cta     { display: none; }
          .nav-hamburger { display: flex; }
        }

        @media (max-width: 640px) {
          .nav         { padding: 20px 24px; }
          .nav.scrolled { padding: 14px 24px; }
          .nav-drawer  { padding: 80px 32px 40px; }
          .nav-drawer-links a { font-size: 30px; }
        }
      `}</style>

      {/* ── Main nav bar ── */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>

        <Link href="/" className="nav-logo">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 90" className="nav-logo-svg">
            <g transform="translate(18, 10)">
              <rect x="27" y="4" width="1.5" height="48" fill="#C9A84C"/>
              <rect x="6" y="18" width="44" height="1.4" fill="#C9A84C"/>
              <line x1="11" y1="19.4" x2="8"  y2="36" stroke="#C9A84C" strokeWidth="1" opacity="0.85"/>
              <line x1="19" y1="19.4" x2="22" y2="36" stroke="#C9A84C" strokeWidth="1" opacity="0.85"/>
              <line x1="37" y1="19.4" x2="34" y2="36" stroke="#C9A84C" strokeWidth="1" opacity="0.85"/>
              <line x1="45" y1="19.4" x2="48" y2="36" stroke="#C9A84C" strokeWidth="1" opacity="0.85"/>
              <path d="M7 36 Q15 45 23 36" fill="none" stroke="#C9A84C" strokeWidth="1.4"/>
              <path d="M33 36 Q41 45 49 36" fill="none" stroke="#C9A84C" strokeWidth="1.4"/>
              <circle cx="27.75" cy="4" r="3" fill="none" stroke="#C9A84C" strokeWidth="1.4"/>
              <rect x="20" y="52" width="16" height="1.4" fill="#C9A84C"/>
              <rect x="25" y="52" width="6"  height="5"   fill="#C9A84C" opacity="0.5"/>
            </g>
            <rect x="88" y="12" width="1" height="66" fill="#C9A84C" opacity="0.45"/>
            <text x="104" y="52" fontFamily="Georgia, 'Times New Roman', serif" fontSize="30" fontWeight="400" letterSpacing="12" className="logo-rights-text">RIGHTS</text>
            <rect x="104" y="58" width="220" height="0.7" fill="#C9A84C" opacity="0.3"/>
            <text x="106" y="76" fontFamily="Georgia, 'Times New Roman', serif" fontSize="10" fontWeight="300" letterSpacing="9" fill="#C9A84C">LAW FIRM</text>
          </svg>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link href="/contact" className="nav-cta">
          Schedule Consultation
        </Link>

        {/* Hamburger */}
        <button
          className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* ── Mobile drawer ── */}
      <div className={`nav-drawer ${menuOpen ? 'open' : ''}`}>
        <ul className="nav-drawer-links">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/contact" className="nav-drawer-cta" onClick={() => setMenuOpen(false)}>
        Schedule Consultation
        </Link>

        <div className="nav-drawer-contact">
          <p>Reach us</p>
          <a href="tel:+254700000000">+977 980 000 000</a>
        </div>
      </div>
    </>
  )
}