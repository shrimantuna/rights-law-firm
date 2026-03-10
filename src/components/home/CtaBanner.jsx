import Link from 'next/link'

export default function CtaBanner() {
  return (
    <>
      <style>{`
        .cta-banner {
          background: var(--gold);
          padding: 100px 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 60px;
          position: relative;
          overflow: hidden;
        }
        .cta-banner::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            -60deg, transparent, transparent 80px,
            rgba(10,22,40,0.03) 80px, rgba(10,22,40,0.03) 81px
          );
          pointer-events: none;
        }
        .cta-banner::after {
          content: 'RIGHTS';
          position: absolute;
          right: -20px; bottom: -40px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 18vw; font-weight: 300;
          color: rgba(10,22,40,0.04);
          line-height: 1; pointer-events: none;
          user-select: none; letter-spacing: -8px;
        }
        .cta-text-block { position: relative; z-index: 1; }
        .cta-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px; font-weight: 300;
          letter-spacing: 5px; text-transform: uppercase;
          color: rgba(10,22,40,0.5); display: block; margin-bottom: 20px;
        }
        .cta-heading {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(38px, 5.5vw, 72px);
          font-weight: 300; color: var(--navy);
          line-height: 1.05; max-width: 680px;
        }
        .cta-heading em { font-style: italic; }
        .cta-actions {
          display: flex; flex-direction: column;
          gap: 16px; align-items: flex-end;
          flex-shrink: 0; position: relative; z-index: 1;
        }
        .cta-btn-primary {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px; font-weight: 300;
          letter-spacing: 3px; text-transform: uppercase;
          color: var(--cream); background: var(--navy);
          padding: 20px 52px; text-decoration: none;
          white-space: nowrap; border: 1px solid var(--navy);
          transition: background 0.3s, color 0.3s;
        }
        .cta-btn-primary:hover { background: transparent; color: var(--navy); }
        .cta-btn-secondary {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px; font-weight: 200;
          letter-spacing: 3px; text-transform: uppercase;
          color: rgba(10,22,40,0.5); text-decoration: none;
          border-bottom: 1px solid rgba(10,22,40,0.2);
          padding-bottom: 3px; white-space: nowrap;
          transition: color 0.3s, border-color 0.3s;
        }
        .cta-btn-secondary:hover { color: var(--navy); border-color: var(--navy); }
        @media (max-width: 1024px) {
          .cta-banner { flex-direction: column; align-items: flex-start; padding: 80px 60px; gap: 48px; }
          .cta-actions { align-items: flex-start; }
        }
        @media (max-width: 640px) {
          .cta-banner { padding: 64px 24px; }
          .cta-btn-primary { padding: 18px 36px; }
        }
      `}</style>

      <div className="cta-banner">
        <div className="cta-text-block">
          <span className="cta-label">Take the First Step</span>
          <h2 className="cta-heading">
            Ready to <em>protect</em><br />what matters most?
          </h2>
        </div>
        <div className="cta-actions">
          <Link href="/contact" className="cta-btn-primary">
            Book a Free Consultation
          </Link>
          <Link href="/practice-areas" className="cta-btn-secondary">
            Explore Our Practice Areas
          </Link>
        </div>
      </div>
    </>
  )
}