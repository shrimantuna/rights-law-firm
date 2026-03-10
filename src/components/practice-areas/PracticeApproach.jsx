const STEPS = [
  {
    num: '01',
    title: 'Initial Consultation',
    desc: 'We begin with a free, confidential consultation to understand your situation, assess your legal position, and outline a clear strategy.',
  },
  {
    num: '02',
    title: 'Strategy & Planning',
    desc: 'Our team develops a tailored legal strategy — identifying risks, opportunities, and the most efficient path to your desired outcome.',
  },
  {
    num: '03',
    title: 'Execution',
    desc: 'We execute with precision and transparency, keeping you informed at every stage and adjusting strategy as circumstances evolve.',
  },
  {
    num: '04',
    title: 'Resolution',
    desc: 'Whether through negotiation, mediation, or litigation, we pursue the best possible outcome and ensure lasting resolution.',
  },
]

export default function PracticeApproach() {
  return (
    <>
      <style>{`
        .pa-approach {
          background: var(--navy);
          padding: var(--section-padding);
        }

        .pa-approach-inner {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 100px;
          align-items: start;
        }

        .pa-approach-left {
          position: sticky;
          top: 120px;
        }

        .pa-approach-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: rgba(247,245,240,0.4);
          line-height: 1.8;
          margin-top: 32px;
          border-left: 1px solid rgba(201,168,76,0.3);
          padding-left: 28px;
        }

        .pa-steps {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .pa-step {
          padding: 44px 48px;
          background: rgba(255,255,255,0.03);
          border-left: 2px solid transparent;
          transition: border-color 0.3s, background 0.3s;
        }

        .pa-step:hover {
          border-left-color: var(--gold);
          background: rgba(201,168,76,0.04);
        }

        .pa-step-num {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 200;
          letter-spacing: 4px;
          color: var(--gold);
          opacity: 0.6;
          margin-bottom: 16px;
        }

        .pa-step-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 28px;
          font-weight: 300;
          color: var(--cream);
          margin-bottom: 12px;
        }

        .pa-step-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: rgba(247,245,240,0.4);
          line-height: 1.75;
        }

        @media (max-width: 1024px) {
          .pa-approach-inner { grid-template-columns: 1fr; gap: 60px; }
          .pa-approach-left { position: static; }
        }

        @media (max-width: 640px) {
          .pa-step { padding: 36px 24px; }
        }
      `}</style>

      <section className="pa-approach">
        <div className="pa-approach-inner">
          <div className="pa-approach-left">
            <span className="section-tag">How We Work</span>
            <h2 className="section-title section-title--light">
              Our <em>Approach</em>
            </h2>
            <p className="pa-approach-body">
              Every matter is different. But our process is always the same —
              methodical, transparent, and relentlessly focused on your outcome.
            </p>
          </div>

          <div className="pa-steps">
            {STEPS.map(step => (
              <div key={step.num} className="pa-step">
                <div className="pa-step-num">{step.num}</div>
                <div className="pa-step-title">{step.title}</div>
                <p className="pa-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}