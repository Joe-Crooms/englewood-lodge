import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Brunswick Stew Scholarship Fundraiser — Englewood Lodge No. 360',
  description: 'Famous Brunswick Stew, $10 per quart. Pickup November 6 & 7, 3–6 PM at 265 Pine St, Englewood. Supporting trade school scholarships.',
}

const ORDER_PHONE = '804-305-9635'

export default function BrunswickStewPage() {
  return (
    <>
      {/* HERO */}
      <header style={{
        background: 'linear-gradient(160deg, #3d1f0a 0%, #8a4b1c 50%, #1a2744 100%)',
        padding: '60px 20px 56px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 50% at 50% 120%, rgba(200,168,75,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          display: 'inline-block',
          background: '#c8a84b',
          color: '#1a2744',
          fontFamily: 'var(--font-display)',
          fontSize: '0.68rem',
          fontWeight: 700,
          letterSpacing: '0.18em',
          padding: '7px 18px',
          borderRadius: 2,
          marginBottom: 20,
          position: 'relative',
        }}>
          Scholarship Fundraiser
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          color: 'white',
          fontSize: 'clamp(1.9rem, 7vw, 3.2rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: 8,
          position: 'relative',
        }}>
          Famous<br /><span style={{ color: '#c8a84b' }}>Brunswick Stew</span>
        </h1>
        <p style={{
          fontFamily: 'var(--font-display)',
          color: 'rgba(255,255,255,0.75)',
          fontSize: 'clamp(0.78rem, 3vw, 0.95rem)',
          letterSpacing: '0.14em',
          marginBottom: 20,
          position: 'relative',
        }}>
          November 6 &amp; 7 &nbsp;·&nbsp; 3:00 – 6:00 PM &nbsp;·&nbsp; 265 Pine Street, Englewood
        </p>
        <div style={{ width: 120, height: 2, background: 'linear-gradient(to right, transparent, #c8a84b, transparent)', margin: '0 auto 32px' }} />
        <a href={`sms:${ORDER_PHONE}`} className="btn btn-gold" style={{ position: 'relative' }}>
          Text to Order
        </a>
      </header>

      {/* DETAILS STRIP */}
      <div style={{
        background: 'var(--navy)',
        borderTop: '2px solid var(--gold)',
        borderBottom: '2px solid var(--gold)',
        padding: '18px 20px',
      }}>
        <div style={{
          maxWidth: 900,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            ['Pickup', 'Fri Nov 6 & Sat Nov 7'],
            ['Time', '3:00 – 6:00 PM'],
            ['Location', '265 Pine Street'],
            ['Price', '$10 per quart'],
            ['Order By', 'November 5'],
          ].map(([label, value]) => (
            <div key={label} style={{
              textAlign: 'center',
              padding: '10px 22px',
              borderRight: '1px solid rgba(200,168,75,0.3)',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6rem',
                letterSpacing: '0.2em',
                color: 'var(--gold)',
                opacity: 0.8,
                marginBottom: 4,
                textTransform: 'uppercase',
              }}>{label}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'white',
              }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '52px 20px' }}>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 40,
          alignItems: 'start',
          marginBottom: 40,
        }}>
          {/* ABOUT + ORDERING */}
          <div>
            <div className="section-label">About</div>
            <h2>Supporting Trade School Scholarships</h2>
            <div className="section-rule" />
            <p style={{ color: 'var(--text)', fontSize: '1rem', lineHeight: 1.8, marginBottom: 16 }}>
              Help local students build a brighter future! Every quart of our famous Brunswick Stew supports the
              Englewood Masonic Lodge No. 360 Scholarship Foundation, which helps graduating seniors attend trade
              schools, vocational programs, nursing programs, and fire and police academies.
            </p>
            <p style={{ color: 'var(--text)', fontSize: '1rem', lineHeight: 1.8, marginBottom: 32, fontStyle: 'italic' }}>
              The lodge does the work&hellip; the kids get the scholarships!
            </p>

            <div className="section-label">How to Order</div>
            <h2>Call or Text</h2>
            <div className="section-rule" />
            <p style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: 16 }}>
              Call or text <a href={`tel:${ORDER_PHONE}`} style={{ color: '#8a4b1c', fontWeight: 700 }}>{ORDER_PHONE}</a>{' '}
              with your <strong>name</strong>, <strong>phone number</strong>, and <strong>number of quarts</strong>.
              To guarantee your order, please order by <strong>November 5th</strong>.
            </p>
            <p style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: 24 }}>
              $10 per quart, packed in freezable quart containers — stock up for the winter!
            </p>

            <div style={{
              background: 'white',
              border: '1px solid var(--border)',
              borderLeft: '4px solid #8a4b1c',
              borderRadius: '0 6px 6px 0',
              padding: '20px 22px',
            }}>
              <p style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: 4 }}>
                <strong>Prepay option:</strong>{' '}
                <span style={{ display: 'inline-block', background: '#3d1f0a', color: '#c8a84b', fontFamily: 'var(--font-display)', fontSize: '0.72rem', fontWeight: 700, padding: '4px 12px', borderRadius: 12, marginLeft: 6, verticalAlign: 'middle' }}>
                  Zelle Karenann (727) 504-7366
                </span>
              </p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.92rem', lineHeight: 1.8 }}>
                <strong>Pickup:</strong> at the lodge, 265 Pine Street, Englewood &nbsp;·&nbsp; Fri Nov 6 &amp; Sat Nov 7, 3:00 – 6:00 PM
              </p>
            </div>
          </div>

          {/* POSTER */}
          <a href="/brunswick-stew.jpg" target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brunswick-stew.jpg"
              alt="Famous Brunswick Stew flyer: $10 per quart, pickup November 6 and 7, 3 to 6 PM at 265 Pine Street, Englewood. Call or text 804-305-9635 to order."
              width={526}
              height={789}
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 6, border: '1px solid var(--border)', boxShadow: '0 4px 18px rgba(0,0,0,0.12)' }}
            />
          </a>
        </div>

      </div>

      {/* Back link */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 20px 48px' }}>
        <Link href="/" style={{ color: 'var(--text-light)', fontFamily: 'var(--font-display)', fontSize: '0.78rem', letterSpacing: '0.08em' }}>
          ← Back to Lodge Home
        </Link>
      </div>
    </>
  )
}
