const TESTIMONIALS = [
  {
    name: 'Daniel Mwangi',
    role: 'CEO, Cornerstone Group',
    tag: 'Corporate Law',
    stars: 5,
    quote: 'Rights Law Firm handled our acquisition with a level of precision and foresight I have never encountered from any other firm. Eleanor and her team were available at every hour, anticipating issues before they arose and navigating them with remarkable composure. Truly exceptional work.',
  },
  {
    name: 'Amara Osei',
    role: 'Private Client',
    tag: 'Family Law',
    stars: 5,
    quote: 'In the most difficult period of my life, they were a steady, compassionate, and fiercely effective presence. Priya never made me feel like just another case. She genuinely cared about the outcome for my children, and it showed in every interaction and every result she achieved.',
  },
  {
    name: 'Sofia Brennan',
    role: 'Founder, Meridian Tech',
    tag: 'Civil Litigation',
    stars: 5,
    quote: 'Their attention to detail and strategic foresight saved our company from what could have been a catastrophic litigation outcome. The team identified a contractual argument that three other firms had missed. I cannot recommend them highly enough.',
  },
  {
    name: 'James Otieno',
    role: 'Private Client',
    tag: 'Criminal Defence',
    stars: 5,
    quote: "Marcus Reid's defence strategy was nothing short of masterful. In a case where the odds were heavily stacked against me, he methodically dismantled the prosecution's case piece by piece. I am deeply grateful for the team's unwavering commitment.",
  },
  {
    name: 'Rachel Kimani',
    role: 'Director, Savanna Properties',
    tag: 'Real Estate',
    stars: 5,
    quote: 'We have used Rights Law Firm for every major property transaction over the past six years. Their real estate team is thorough, responsive, and always finds a way to get the deal done. They have become an indispensable part of how we operate.',
  },
  {
    name: 'Thomas Odhiambo',
    role: 'Managing Director, Apex Manufacturing',
    tag: 'Employment Law',
    stars: 5,
    quote: 'When we faced a complex redundancy situation involving over 200 employees, Rights Law Firm guided us through every step with legal precision and genuine sensitivity. The outcome was fair, legally sound, and preserved our company\'s reputation.',
  },
  {
    name: 'Fatima Al-Hassan',
    role: 'Private Client',
    tag: 'Family Law',
    stars: 5,
    quote: 'Priya handled my divorce with extraordinary care. She was honest about what was realistic, firm when she needed to be, and never lost sight of what truly mattered — my children\'s stability. I felt supported throughout every stage.',
  },
  {
    name: 'Patrick Njoroge',
    role: 'CEO, Rift Valley Logistics',
    tag: 'Corporate Law',
    stars: 5,
    quote: 'Eleanor Voss restructured our entire holding company structure in a way that saved us millions in tax exposure and set us up perfectly for our Series B. The quality of thinking at this firm is genuinely world-class.',
  },
  {
    name: 'Grace Wanjiku',
    role: 'Private Client',
    tag: 'Criminal Defence',
    stars: 5,
    quote: 'I was facing charges that could have destroyed my career. Marcus was not only a brilliant strategist but a calm, reassuring presence when I was at my lowest. The charges were dropped. I will be forever grateful.',
  },
]

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="star">★</span>
      ))}
    </div>
  )
}

export default function TestimonialsGrid() {
  return (
    <>
      <style>{`
        .tsGrid-section {
          background: var(--cream);
          padding: var(--section-padding);
        }

        .tsGrid-filter {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 64px;
        }

        .tsGrid-filter-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--slate);
          display: flex;
          align-items: center;
          margin-right: 8px;
        }

        .tsGrid-tag {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--navy);
          border: 1px solid rgba(10,22,40,0.15);
          padding: 8px 20px;
          cursor: pointer;
          transition: all 0.3s;
          background: transparent;
        }

        .tsGrid-tag:hover,
        .tsGrid-tag.active {
          background: var(--navy);
          color: var(--cream);
          border-color: var(--navy);
        }

        /* Masonry-style grid */
        .tsGrid-grid {
          columns: 3;
          column-gap: 2px;
        }

        .tsGrid-card {
          background: var(--cream-dark);
          padding: 44px 40px;
          break-inside: avoid;
          margin-bottom: 2px;
          position: relative;
          overflow: hidden;
          transition: background 0.4s, transform 0.3s;
          display: block;
        }

        .tsGrid-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 0; height: 3px;
          background: var(--gold);
          transition: width 0.5s ease;
        }

        .tsGrid-card:hover {
          background: var(--white);
          transform: translateY(-3px);
        }

        .tsGrid-card:hover::before { width: 100%; }

        .stars {
          display: flex;
          gap: 3px;
          margin-bottom: 20px;
        }

        .star {
          color: var(--gold);
          font-size: 13px;
        }

        .tsGrid-quote-mark {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 60px;
          line-height: 0.6;
          color: var(--gold);
          opacity: 0.25;
          display: block;
          margin-bottom: 16px;
          user-select: none;
        }

        .tsGrid-quote {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: var(--charcoal);
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 28px;
        }

        .tsGrid-divider {
          width: 32px;
          height: 1px;
          background: var(--gold);
          opacity: 0.5;
          margin-bottom: 20px;
        }

        .tsGrid-name {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 20px;
          font-weight: 400;
          color: var(--navy);
          margin-bottom: 4px;
        }

        .tsGrid-role {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--slate);
          margin-bottom: 12px;
        }

        .tsGrid-badge {
          display: inline-block;
          font-family: 'Josefin Sans', sans-serif;
          font-size: 8px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
          background: rgba(201,168,76,0.2);
          padding: 4px 12px;
        }

        @media (max-width: 1024px) {
          .tsGrid-grid { columns: 2; }
        }

        @media (max-width: 640px) {
          .tsGrid-grid { columns: 1; }
          .tsGrid-card { padding: 36px 28px; }
        }
      `}</style>

      <section className="tsGrid-section">
        <div className="tsGrid-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="tsGrid-card">
              <Stars count={t.stars} />
              <span className="tsGrid-quote-mark">"</span>
              <p className="tsGrid-quote">{t.quote}</p>
              <div className="tsGrid-divider" />
              <div className="tsGrid-name">{t.name}</div>
              <div className="tsGrid-role">{t.role}</div>
              <span className="tsGrid-badge">{t.tag}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}