'use client'

import { useState } from 'react'

export default function InsightsNewsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (!email) return
    setSubmitted(true)
  }

  return (
    <>
      <style>{`
        .in-section {
          background: var(--navy);
          padding: 100px 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 80px;
          position: relative;
          overflow: hidden;
        }

        .in-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -60deg,
            transparent,
            transparent 80px,
            rgba(201,168,76,0.015) 80px,
            rgba(201,168,76,0.015) 81px
          );
          pointer-events: none;
        }

        .in-text { position: relative; z-index: 1; max-width: 480px; }

        .in-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 300;
          color: var(--cream);
          line-height: 1.15;
          margin-bottom: 16px;
        }

        .in-title em { font-style: italic; color: var(--gold); }

        .in-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(247,245,240,0.4);
          line-height: 1.75;
        }

        .in-form {
          display: flex;
          gap: 0;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
        }

        .in-input {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: var(--cream);
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(201,168,76,0.2);
          border-right: none;
          padding: 16px 28px;
          width: 320px;
          outline: none;
          transition: border-color 0.3s;
        }

        .in-input::placeholder { color: rgba(247,245,240,0.25); }
        .in-input:focus { border-color: rgba(201,168,76,0.5); }

        .in-btn {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          background: var(--gold);
          border: 1px solid var(--gold);
          padding: 16px 32px;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.3s;
        }

        .in-btn:hover { background: var(--gold-light); }

        .in-success {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-style: italic;
          color: var(--gold);
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .in-section {
            flex-direction: column;
            align-items: flex-start;
            padding: 80px 60px;
            gap: 48px;
          }
        }

        @media (max-width: 640px) {
          .in-section { padding: 64px 24px; }
          .in-form { flex-direction: column; }
          .in-input { width: 100%; border-right: 1px solid rgba(201,168,76,0.2); border-bottom: none; }
          .in-input:focus { border-color: rgba(201,168,76,0.5); }
        }
      `}</style>

      <section className="in-section">
        <div className="in-text">
          <h2 className="in-title">
            Stay <em>Informed</em>
          </h2>
          <p className="in-desc">
            Subscribe to receive our latest legal insights, case updates, and
            practical guidance directly to your inbox. No spam — just clarity.
          </p>
        </div>

        {submitted ? (
          <p className="in-success">
            Thank you — you're on the list.
          </p>
        ) : (
          <div className="in-form">
            <input
              type="email"
              placeholder="Your email address"
              className="in-input"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="in-btn" onClick={handleSubmit}>
              Subscribe
            </button>
          </div>
        )}
      </section>
    </>
  )
}