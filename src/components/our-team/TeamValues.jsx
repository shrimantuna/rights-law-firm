const VALUES = [
  {
    num: '01',
    title: 'Principle Over Convenience',
    desc: 'We never take the easy road at the expense of what is right. Every decision we make is guided by our commitment to ethical, principled practice.',
  },
  {
    num: '02',
    title: 'Excellence Without Exception',
    desc: 'Whether it is a multi-billion shilling transaction or a personal family matter, every client receives the full weight of our expertise and attention.',
  },
  {
    num: '03',
    title: 'Transparency Always',
    desc: 'You will always know where your matter stands. We communicate clearly, honestly, and proactively — no surprises, no excuses.',
  },
]

export default function TeamValues() {
  return (
    <>
      <style>{`
        .tv-section {
          background: var(--navy);
          padding: var(--section-padding);
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 100px;
          align-items: center;
        }

        .tv-left {}

        .tv-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: rgba(247,245,240,0.4);
          line-height: 1.8;
          margin-top: 32px;
          border-left: 1px solid rgba(201,168,76,0.3);
          padding-left: 28px;
        }

        .tv-values {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .tv-value {
          padding: 40px 44px;
          background: rgba(255,255,255,0.03);
          border-left: 2px solid transparent;
          transition: all 0.3s;
        }

        .tv-value:hover {
          border-left-color: var(--gold);
          background: rgba(201,168,76,0.04);
        }

        .tv-value-num {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 4px;
          color: var(--gold);
          opacity: 0.6;
          margin-bottom: 14px;
        }

        .tv-value-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 300;
          color: var(--cream);
          margin-bottom: 12px;
        }

        .tv-value-desc {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: rgba(247,245,240,0.4);
          line-height: 1.75;
        }

        @media (max-width: 1024px) {
          .tv-section { grid-template-columns: 1fr; gap: 60px; }
        }

        @media (max-width: 640px) {
          .tv-value { padding: 32px 24px; }
        }
      `}</style>

      <section className="tv-section">
        <div className="tv-left">
          <span className="section-tag">What Drives Us</span>
          <h2 className="section-title section-title--light">
            Our <em>Values</em>
          </h2>
          <p className="tv-body">
            The values that define how we work are not aspirational — they are
            the lived standard by which every member of this firm is held.
          </p>
        </div>

        <div className="tv-values">
          {VALUES.map(v => (
            <div key={v.num} className="tv-value">
              <div className="tv-value-num">{v.num}</div>
              <div className="tv-value-title">{v.title}</div>
              <p className="tv-value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}