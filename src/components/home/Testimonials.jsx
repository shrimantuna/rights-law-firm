'use client'

import { useState, useEffect } from 'react'

const TESTIMONIALS = [
  {
    quote: 'Rights Law Firm handled our acquisition with a level of precision and foresight I have never encountered from any other firm. Truly exceptional.',
    name: 'Daniel Mwangi',
    role: 'CEO, Cornerstone Group',
    tag: 'Corporate Law',
  },
  {
    quote: 'In the most difficult period of my life, they were a steady, compassionate, and fiercely effective presence. I could not have navigated it without them.',
    name: 'Amara Osei',
    role: 'Private Client',
    tag: 'Family Law',
  },
  {
    quote: 'Their attention to detail and strategic foresight saved our company from what could have been a catastrophic litigation outcome.',
    name: 'Sofia Brennan',
    role: 'Founder, Meridian Tech',
    tag: 'Civil Litigation',
  },
  {
    quote: 'Marcus Reid\'s defence strategy was nothing short of masterful. I am deeply grateful for the team\'s unwavering commitment to my case.',
    name: 'James Otieno',
    role: 'Private Client',
    tag: 'Criminal Defence',
  },
]

export default function Testimonials() {
  const [active, setActive]   = useState(0)
  const [fading, setFading]   = useState(false)

  const goTo = (index) => {
    if (index === active) return
    setFading(true)
    setTimeout(() => {
      setActive(index)
      setFading(false)
    }, 300)
  }

  useEffect(() => {
    const t = setInterval(() => {
      goTo((active + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(t)
  }, [active])

  const t = TESTIMONIALS[active]

  return (
    <>
      <style>{`
        .testimonials {
          background: var(--navy);
          padding: var(--section-padding);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        /* Subtle radial glow */
        .testimonials::before {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 60vw; height: 60vw;
          background: radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%);
          pointer-events: none;
        }

        .testi-tag-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .testi-tag-line {
          width: 40px; height: 1px;
          background: var(--gold);
          opacity: 0.5;
        }

        .testi-body {
          max-width: 820px;
          position: relative;
          z-index: 1;
          margin-top: 64px;
        }

        .testi-open-quote {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 100px;
          line-height: 0.6;
          color: var(--gold);
          opacity: 0.25;
          display: block;
          margin-bottom: 28px;
          user-select: none;
        }

        .testi-quote {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(22px, 3vw, 36px);
          font-weight: 300;
          font-style: italic;
          color: var(--cream);
          line-height: 1.55;
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .testi-quote.fading {
          opacity: 0;
          transform: translateY(10px);
        }

        .testi-author-block {
          margin-top: 48px;
          transition: opacity 0.3s ease;
        }

        .testi-author-block.fading { opacity: 0; }

        .testi-badge {
          display: inline-block;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          padding: 5px 14px;
          margin-bottom: 20px;
        }

        .testi-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          color: var(--cream);
          display: block;
          margin-bottom: 4px;
        }

        .testi-role {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(247, 245, 240, 0.3);
        }

        /* Dots */
        .testi-dots {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin-top: 64px;
          position: relative;
          z-index: 1;
        }

        .testi-dot {
          height: 6px; width: 6px;
          border-radius: 3px;
          background: rgba(201, 168, 76, 0.25);
          border: none;
          padding: 0;
          cursor: pointer;
          transition: width 0.4s ease, background 0.4s ease;
        }

        .testi-dot.active {
          width: 32px;
          background: var(--gold);
        }

        @media (max-width: 640px) {
          .testi-body { margin-top: 48px; }
          .testi-quote { font-size: 20px; }
        }
      `}</style>

      <section className="testimonials">
        <div className="testi-tag-row">
          <div className="testi-tag-line" />
          <span className="section-tag" style={{margin:0}}>Client Voices</span>
          <div className="testi-tag-line" />
        </div>

        <h2 className="section-title section-title--light">
          What Our <em>Clients Say</em>
        </h2>

        <div className="testi-body">
          <span className="testi-open-quote">"</span>

          <p className={`testi-quote ${fading ? 'fading' : ''}`}>
            {t.quote}
          </p>

          <div className={`testi-author-block ${fading ? 'fading' : ''}`}>
            <span className="testi-badge">{t.tag}</span>
            <span className="testi-name">{t.name}</span>
            <span className="testi-role">{t.role}</span>
          </div>
        </div>

        <div className="testi-dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`testi-dot ${i === active ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </section>
    </>
  )
}