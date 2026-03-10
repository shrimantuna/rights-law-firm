'use client'

import { useState } from 'react'

const FAQS = [
  {
    q: 'Is the initial consultation really free?',
    a: 'Yes. We offer a free, no-obligation initial consultation for all new enquiries. This gives us the opportunity to understand your situation and advise you on the best path forward — with no commitment required.',
  },
  {
    q: 'How quickly will someone get back to me?',
    a: 'We aim to respond to all enquiries within one business day. For urgent matters, please call us directly on our main line and let the receptionist know it is urgent — we will prioritise accordingly.',
  },
  {
    q: 'Are my communications with the firm confidential?',
    a: 'Absolutely. All communications with Rights Law Firm are protected by legal professional privilege and treated with complete confidentiality from the very first contact.',
  },
  {
    q: 'Do you offer payment plans or alternative fee arrangements?',
    a: 'We understand that legal costs can be a concern. Depending on the nature of your matter, we offer fixed fees, capped fees, and in appropriate cases, conditional fee arrangements. We will always be transparent about costs upfront.',
  },
  {
    q: 'Can I meet with an attorney outside of regular office hours?',
    a: 'For urgent matters, yes. Our emergency line is available 24/7. For non-urgent consultations outside regular hours, please let us know when scheduling and we will do our best to accommodate you.',
  },
]

export default function ContactFAQ() {
  const [open, setOpen] = useState(null)

  return (
    <>
      <style>{`
        .cf-section {
          background: var(--navy);
          padding: var(--section-padding);
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 100px;
          align-items: start;
        }

        .cf-left {
          position: sticky;
          top: 120px;
        }

        .cf-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: rgba(247,245,240,0.4);
          line-height: 1.8;
          margin-top: 32px;
          border-left: 1px solid rgba(201,168,76,0.3);
          padding-left: 28px;
        }

        .cf-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .cf-item {
          background: rgba(255,255,255,0.03);
          border-left: 2px solid transparent;
          transition: border-color 0.3s, background 0.3s;
          overflow: hidden;
        }

        .cf-item.open {
          border-left-color: var(--gold);
          background: rgba(201,168,76,0.04);
        }

        .cf-question {
          width: 100%;
          background: none;
          border: none;
          padding: 32px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          cursor: pointer;
          text-align: left;
        }

        .cf-q-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 300;
          color: var(--cream);
          line-height: 1.3;
          transition: color 0.3s;
        }

        .cf-item.open .cf-q-text { color: var(--gold); }

        .cf-icon {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(201,168,76,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 18px;
          color: var(--gold);
          transition: all 0.3s;
        }

        .cf-item.open .cf-icon {
          background: var(--gold);
          color: var(--navy);
          border-color: var(--gold);
        }

        .cf-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, opacity 0.3s ease;
          opacity: 0;
        }

        .cf-item.open .cf-answer {
          max-height: 300px;
          opacity: 1;
        }

        .cf-answer-inner {
          padding: 0 40px 32px;
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: rgba(247,245,240,0.45);
          line-height: 1.8;
        }

        @media (max-width: 1024px) {
          .cf-section {
            grid-template-columns: 1fr;
            gap: 60px;
          }
          .cf-left { position: static; }
        }

        @media (max-width: 640px) {
          .cf-question { padding: 28px 24px; }
          .cf-answer-inner { padding: 0 24px 28px; }
          .cf-q-text { font-size: 19px; }
        }
      `}</style>

      <section className="cf-section">
        <div className="cf-left">
          <span className="section-tag">Common Questions</span>
          <h2 className="section-title section-title--light">
            Frequently<br /><em>Asked</em>
          </h2>
          <p className="cf-body">
            Some of the questions we hear most often. If yours is not here,
            just reach out — we are happy to help.
          </p>
        </div>

        <div className="cf-list">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`cf-item ${open === i ? 'open' : ''}`}
            >
              <button
                className="cf-question"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="cf-q-text">{faq.q}</span>
                <div className="cf-icon">{open === i ? '−' : '+'}</div>
              </button>
              <div className="cf-answer">
                <p className="cf-answer-inner">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}