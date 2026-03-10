import Link from 'next/link'

const PRACTICE_LINKS = [
  'Corporate Law',
  'Civil Litigation',
  'Family Law',
  'Criminal Defence',
  'Real Estate',
  'Employment Law',
]

const NAV_LINKS = [
  { label: 'Home',           href: '/' },
  { label: 'Practice Areas', href: '/practice-areas' },
  { label: 'Our Team',       href: '/our-team' },
  { label: 'Testimonials',   href: '/testimonials' },
  { label: 'Legal Insights', href: '/legal-insights' },
  { label: 'Careers',        href: '/careers' },
  { label: 'Contact',        href: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <>
      <style>{`
        /* ── Footer wrapper ── */
        .footer {
          background: var(--navy);
          padding: 100px 80px 44px;
        }

        /* ── Top grid ── */
        .footer-top {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.4fr;
          gap: 64px;
          padding-bottom: 64px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        }

        /* ── Brand column ── */
        .footer-brand-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 300;
          letter-spacing: 6px;
          color: var(--cream);
          display: block;
        }

        .footer-brand-sub {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 200;
          letter-spacing: 6px;
          color: var(--gold);
          text-transform: uppercase;
          display: block;
          margin-top: 4px;
        }

        .footer-brand-divider {
          width: 40px;
          height: 1px;
          background: var(--gold);
          margin: 28px 0;
          opacity: 0.6;
        }

        .footer-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: rgba(247, 245, 240, 0.35);
          line-height: 1.85;
          max-width: 290px;
        }

        .footer-social {
          display: flex;
          gap: 16px;
          margin-top: 36px;
        }

        .footer-social a {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.25);
          text-decoration: none;
          border: 1px solid rgba(247, 245, 240, 0.1);
          padding: 8px 14px;
          transition: color 0.3s, border-color 0.3s;
        }

        .footer-social a:hover {
          color: var(--gold);
          border-color: var(--gold);
        }

        /* ── Column headers ── */
        .footer-col-title {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 4px;
          color: var(--gold);
          text-transform: uppercase;
          margin-bottom: 32px;
          display: block;
        }

        /* ── Link lists ── */
        .footer-link-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-link-list a {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(247, 245, 240, 0.4);
          text-decoration: none;
          transition: color 0.3s, padding-left 0.3s;
          display: inline-block;
        }

        .footer-link-list a:hover {
          color: var(--gold);
          padding-left: 6px;
        }

        /* ── Contact column ── */
        .footer-contact-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .footer-contact-block p,
        .footer-contact-block a {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: rgba(247, 245, 240, 0.35);
          line-height: 1.8;
          text-decoration: none;
          transition: color 0.3s;
        }

        .footer-contact-block a:hover {
          color: var(--gold);
        }

        .footer-contact-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin: 20px 0;
        }

        /* ── Bottom bar ── */
        .footer-bottom {
          padding-top: 36px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-copy {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          color: rgba(247, 245, 240, 0.18);
        }

        .footer-bottom-links {
          display: flex;
          gap: 32px;
        }

        .footer-bottom-links a {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.18);
          text-decoration: none;
          transition: color 0.3s;
        }

        .footer-bottom-links a:hover {
          color: var(--gold);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .footer {
            padding: 80px 60px 40px;
          }
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 48px;
          }
        }

        @media (max-width: 640px) {
          .footer {
            padding: 64px 24px 32px;
          }
          .footer-top {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-top">

          {/* ── Brand ── */}
          <div>
            <Link href="/">
              <span className="footer-brand-name">RIGHTS</span>
              <span className="footer-brand-sub">Law Firm</span>
            </Link>
            <div className="footer-brand-divider" />
            <p className="footer-desc">
              Principled legal representation for individuals, families, and
              businesses. Justice pursued without compromise since 1991.
            </p>
            <div className="footer-social">
              <a href="#">LinkedIn</a>
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
            </div>
          </div>

          {/* ── Navigation ── */}
          <div>
            <span className="footer-col-title">Navigation</span>
            <ul className="footer-link-list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Practice Areas ── */}
          <div>
            <span className="footer-col-title">Practice Areas</span>
            <ul className="footer-link-list">
              {PRACTICE_LINKS.map(area => (
                <li key={area}>
                  <Link href="/practice-areas">{area}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <span className="footer-col-title">Contact</span>
            <div className="footer-contact-block">
              <p>123 New Road</p>
              <p>Kathmandu, Ward no 12</p>
              <p>Nepal, 00100</p>
              <div className="footer-contact-divider" />
              <a href="tel:+254700000000">+977 980 000 000</a>
              <a href="mailto:hello@rightslawfirm.com">
                hello@rightslawfirm.com
              </a>
              <div className="footer-contact-divider" />
              <p>Mon – Fri: 8:00am – 6:00pm</p>
              <p>Emergency: 24 / 7</p>
            </div>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <span className="footer-copy">
            © {year} Rights Law Firm. All Rights Reserved.
          </span>
          <nav className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Disclaimer</a>
          </nav>
        </div>
      </footer>
    </>
  )
}