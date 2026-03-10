'use client'

import { useState } from 'react'

const PRACTICES = [
  'Corporate Law',
  'Civil Litigation',
  'Family Law',
  'Criminal Defence',
  'Real Estate',
  'Employment Law',
  'Intellectual Property',
  'Banking & Finance',
  'Careers Enquiry',
  'Other',
]

const INFO_ITEMS = [
  {
    label: 'Visit Us',
    lines: ['123 New Road, Ward no 12', 'Kathmandu, Nepal 00100'],
  },
  {
    label: 'Call Us',
    lines: ['+977 984 000 000', '+977 980 000 000'],
  },
  {
    label: 'Email Us',
    lines: ['hello@rightslawfirm.com', 'urgent@rightslawfirm.com'],
  },
  {
    label: 'Office Hours',
    lines: ['Monday – Friday: 8:00am – 6:00pm', 'Emergency line: 24 / 7'],
  },
]

export default function ContactMain() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    practice: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors]       = useState({})

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim())  e.lastName  = 'Required'
    if (!form.email.trim())     e.email     = 'Required'
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim())   e.message   = 'Required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSubmitted(true)
  }

  return (
    <>
      <style>{`
        .cm-section {
          background: var(--cream);
          padding: var(--section-padding);
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        /* ── Form side ── */
        .cm-form-head {
          margin-bottom: 48px;
        }

        .cm-form-body {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .cm-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .cm-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cm-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--navy);
        }

        .cm-label span {
          color: var(--gold);
          margin-left: 2px;
        }

        .cm-input,
        .cm-select,
        .cm-textarea {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 16px;
          color: var(--navy);
          background: var(--cream-dark);
          border: 1px solid transparent;
          padding: 14px 20px;
          outline: none;
          transition: border-color 0.3s, background 0.3s;
          width: 100%;
        }

        .cm-input::placeholder,
        .cm-textarea::placeholder {
          color: rgba(10,22,40,0.25);
        }

        .cm-input:focus,
        .cm-select:focus,
        .cm-textarea:focus {
          border-color: var(--gold);
          background: var(--white);
        }

        .cm-input.error,
        .cm-select.error,
        .cm-textarea.error {
          border-color: #c0392b;
        }

        .cm-select {
          appearance: none;
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23C9A84C' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 18px center;
          padding-right: 44px;
        }

        .cm-textarea {
          resize: vertical;
          min-height: 140px;
          line-height: 1.6;
        }

        .cm-error-text {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          letter-spacing: 2px;
          color: #c0392b;
        }

        .cm-submit {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--cream);
          background: var(--navy);
          border: 1px solid var(--navy);
          padding: 20px 48px;
          cursor: pointer;
          transition: all 0.3s;
          align-self: flex-start;
          margin-top: 8px;
        }

        .cm-submit:hover {
          background: transparent;
          color: var(--navy);
        }

        /* Success state */
        .cm-success {
          padding: 60px 48px;
          background: var(--cream-dark);
          border-left: 3px solid var(--gold);
          text-align: left;
        }

        .cm-success-icon {
          font-size: 40px;
          margin-bottom: 20px;
          display: block;
        }

        .cm-success-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 36px;
          font-weight: 300;
          color: var(--navy);
          margin-bottom: 16px;
        }

        .cm-success-title em { font-style: italic; color: var(--gold); }

        .cm-success-body {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 18px;
          color: var(--slate);
          line-height: 1.75;
        }

        /* ── Info side ── */
        .cm-info {
          position: sticky;
          top: 120px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .cm-info-card {
          background: var(--cream-dark);
          padding: 36px 40px;
          border-left: 2px solid transparent;
          transition: border-color 0.3s, background 0.3s;
        }

        .cm-info-card:hover {
          border-left-color: var(--gold);
          background: var(--white);
        }

        .cm-info-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 300;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 14px;
        }

        .cm-info-line {
          font-family: 'EB Garamond', Georgia, serif;
          font-size: 17px;
          color: var(--navy);
          line-height: 1.7;
        }

        /* Map placeholder */
        .cm-map {
          margin-top: 2px;
          background: var(--navy);
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .cm-map::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 28px,
            rgba(201,168,76,0.05) 28px,
            rgba(201,168,76,0.05) 29px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 28px,
            rgba(201,168,76,0.05) 28px,
            rgba(201,168,76,0.05) 29px
          );
        }

        .cm-map-label {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 9px;
          font-weight: 200;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: rgba(201,168,76,0.4);
          position: relative;
          z-index: 1;
        }

        .cm-map-dot {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--gold);
          z-index: 2;
          box-shadow: 0 0 0 6px rgba(201,168,76,0.2),
                      0 0 0 14px rgba(201,168,76,0.08);
        }

        @media (max-width: 1024px) {
          .cm-section {
            grid-template-columns: 1fr;
            gap: 64px;
          }
          .cm-info { position: static; }
        }

        @media (max-width: 640px) {
          .cm-row { grid-template-columns: 1fr; }
          .cm-info-card { padding: 28px 24px; }
        }
      `}</style>

      <section className="cm-section">

        {/* ── Form ── */}
        <div>
          <div className="cm-form-head">
            <span className="section-tag">Send a Message</span>
            <h2 className="section-title">
              Start the <em>Conversation</em>
            </h2>
          </div>

          {submitted ? (
            <div className="cm-success">
              <span className="cm-success-icon">✦</span>
              <h3 className="cm-success-title">
                Message <em>Received</em>
              </h3>
              <p className="cm-success-body">
                Thank you for reaching out. A member of our team will review
                your enquiry and be in contact within one business day.
                All communications are treated with complete confidentiality.
              </p>
            </div>
          ) : (
            <div className="cm-form-body">
              <div className="cm-row">
                <div className="cm-field">
                  <label className="cm-label">First Name <span>*</span></label>
                  <input
                    className={`cm-input ${errors.firstName ? 'error' : ''}`}
                    placeholder="Eleanor"
                    value={form.firstName}
                    onChange={e => update('firstName', e.target.value)}
                  />
                  {errors.firstName && <span className="cm-error-text">{errors.firstName}</span>}
                </div>
                <div className="cm-field">
                  <label className="cm-label">Last Name <span>*</span></label>
                  <input
                    className={`cm-input ${errors.lastName ? 'error' : ''}`}
                    placeholder="Voss"
                    value={form.lastName}
                    onChange={e => update('lastName', e.target.value)}
                  />
                  {errors.lastName && <span className="cm-error-text">{errors.lastName}</span>}
                </div>
              </div>

              <div className="cm-row">
                <div className="cm-field">
                  <label className="cm-label">Email Address <span>*</span></label>
                  <input
                    type="email"
                    className={`cm-input ${errors.email ? 'error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => update('email', e.target.value)}
                  />
                  {errors.email && <span className="cm-error-text">{errors.email}</span>}
                </div>
                <div className="cm-field">
                  <label className="cm-label">Phone Number</label>
                  <input
                    className="cm-input"
                    placeholder="+977 980 000 000"
                    value={form.phone}
                    onChange={e => update('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="cm-field">
                <label className="cm-label">Area of Interest</label>
                <select
                  className="cm-select"
                  value={form.practice}
                  onChange={e => update('practice', e.target.value)}
                >
                  <option value="">Select a practice area...</option>
                  {PRACTICES.map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="cm-field">
                <label className="cm-label">Your Message <span>*</span></label>
                <textarea
                  className={`cm-textarea ${errors.message ? 'error' : ''}`}
                  placeholder="Please briefly describe your matter or enquiry..."
                  value={form.message}
                  onChange={e => update('message', e.target.value)}
                />
                {errors.message && <span className="cm-error-text">{errors.message}</span>}
              </div>

              <button className="cm-submit" onClick={handleSubmit}>
                Send Message →
              </button>
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className="cm-info">
          {INFO_ITEMS.map(item => (
            <div key={item.label} className="cm-info-card">
              <div className="cm-info-label">{item.label}</div>
              {item.lines.map(line => (
                <div key={line} className="cm-info-line">{line}</div>
              ))}
            </div>
          ))}

          <div className="cm-map">
            <div className="cm-map-dot" />
            <span className="cm-map-label">Kathmandu, Nepal</span>
          </div>
        </div>

      </section>
    </>
  )
}