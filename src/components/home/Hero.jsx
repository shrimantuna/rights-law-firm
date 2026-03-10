'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <style>{`
        .hero {
          min-height: 100vh;
          background: var(--navy);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 80px 90px;
          position: relative;
          overflow: hidden;
        }

        /* Giant watermark letter */
        .hero-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 32vw;
          font-weight: 300;
          color: rgba(255, 255, 255, 0.018);
          white-space: nowrap;
          pointer-events: none;
          user-select: none;
          letter-spacing: -16px;
          line-height: 1;
        }

        /* Subtle diagonal texture overlay */
        .hero-texture {
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 60px,
            rgba(201, 168, 76, 0.012) 60px,
            rgba(201, 168, 76, 0.012) 61px
          );
          pointer-events: none;
        }

        /* Gold vertical accent line */
        .hero-line {
          width: 1px;
          height: 0;
          background: linear-gradient(to bottom, transparent, var(--gold), transparent);
          margin-bottom: 48px;
          opacity: 0;
          transition: height 1s ease 0.1s, opacity 0.6s ease 0.1s;
        }

        .hero-line.visible {
          height: 80px;
          opacity: 1;
        }

        /* Small tag above headline */
        .hero-tag {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 6px;
          color: var(--gold);
          text-transform: uppercase;
          margin-bottom: 36px;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s;
        }

        .hero-tag.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Main headline */
        .hero-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(56px, 9vw, 120px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.0;
          max-width: 920px;
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 1s ease 0.6s, transform 1s ease 0.6s;
        }

        .hero-title.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-title em {
          font-style: italic;
          color: var(--gold);
        }

        /* Sub row — description + CTA */
        .hero-sub {
          margin-top: 52px;
          display: flex;
          align-items: center;
          gap: 64px;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease 1s, transform 0.8s ease 1s;
        }

        .hero-sub.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-sub-divider {
          width: 1px;
          height: 64px;
          background: rgba(201, 168, 76, 0.3);
          flex-shrink: 0;
        }

        .hero-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: rgba(247, 245, 240, 0.45);
          max-width: 400px;
          line-height: 1.75;
        }

        .hero-actions {
          display: flex;
          flex-direction: column;
          gap: 40px;
          flex-shrink: 0;
        }

        .hero-cta-primary {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 18px 44px;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.3s;
        }

        .hero-cta-primary:hover {
          background: var(--gold-light);
        }

        .hero-cta-secondary {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.45);
          text-decoration: none;
          text-align: center;
          padding-bottom: 18px;
          border-bottom: 1px solid rgba(201, 168, 76, 0.3);
          transition: color 0.3s, border-color 0.3s;
        }

        .hero-cta-secondary:hover {
          color: var(--gold);
          border-color: var(--gold);
        }

        /* Scroll indicator */
        .hero-scroll {
          position: absolute;
          right: 80px;
          bottom: 90px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          opacity: 0;
          transition: opacity 0.8s ease 1.4s;
        }

        .hero-scroll.visible {
          opacity: 1;
        }

        .hero-scroll-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 200;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.25);
          writing-mode: vertical-rl;
        }

        .hero-scroll-bar {
          width: 1px;
          height: 56px;
          background: linear-gradient(to bottom, rgba(201,168,76,0.6), transparent);
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50%       { opacity: 1;   transform: scaleY(1.15); }
        }

        /* Corner year stamp */
        .hero-year {
          position: absolute;
          left: 80px;
          bottom: 60px;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 3px;
          color: rgba(247, 245, 240, 0.18);
          opacity: 0;
          transition: opacity 0.8s ease 1.4s;
        }

        .hero-year.visible {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .hero { padding: 0 40px 70px; }
          .hero-scroll,
          .hero-year { right: 40px; left: 40px; }
          .hero-sub { flex-direction: column; align-items: flex-start; gap: 36px; }
          .hero-sub-divider { display: none; }
        }

        @media (max-width: 640px) {
          .hero { padding: 0 24px 60px; }
          .hero-scroll { display: none; }
          .hero-year { left: 24px; bottom: 60px; }
          .hero-title { font-size: clamp(44px, 14vw, 72px); }
          .hero-desc { font-size: 16px; }
        }
      `}</style>

      <section className="hero">
        <div className="hero-watermark">R</div>
        <div className="hero-texture" />

        <div className={`hero-line ${visible ? 'visible' : ''}`} />
        <p className={`hero-tag ${visible ? 'visible' : ''}`}>
          Established · Principled · Relentless
        </p>

        <h1 className={`hero-title ${visible ? 'visible' : ''}`}>
          Your Rights.<br />
          <em>Defended</em><br />
          Without Compromise.
        </h1>

        <div className={`hero-sub ${visible ? 'visible' : ''}`}>
          <div className="hero-sub-divider" />
          <p className="hero-desc">
            Rights Law Firm brings decades of combined expertise and an
            unwavering commitment to justice — for individuals, families, and
            businesses navigating the complexity of the law.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="hero-cta-primary">
              Schedule a Consultation
            </Link>
            <Link href="/practice-areas" className="hero-cta-secondary">
              View Practice Areas
            </Link>
          </div>
        </div>

        <div className={`hero-scroll ${visible ? 'visible' : ''}`}>
          <span className="hero-scroll-label">Scroll</span>
          <div className="hero-scroll-bar" />
        </div>

        <span className={`hero-year ${visible ? 'visible' : ''}`}>
          Est. 1991 · Kathmandu, Nepal 
        </span>
      </section>
    </>
  )
}