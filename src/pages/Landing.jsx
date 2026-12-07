import { Link } from 'react-router-dom';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useTheme } from '../data/ThemeContext';

export default function Landing() {
  const { t } = useI18n();
  const { isDark, toggleTheme } = useTheme();
  const l = t.landing;

  const features = [
    { title: l.featureExpertTitle, desc: l.featureExpertDesc },
    { title: l.featureDiaryTitle, desc: l.featureDiaryDesc },
    { title: l.featureEmergencyTitle, desc: l.featureEmergencyDesc },
    { title: l.featureSelfCareTitle, desc: l.featureSelfCareDesc },
  ];

  return (
    <div className="fade-in">
      <style>{`
        .landing-hero {
          position: relative;
          min-height: 92svh;
          display: flex;
          align-items: center;
          padding: 7.5rem clamp(1.25rem, 4vw, 3rem) 4.5rem;
          overflow: hidden;
          background: var(--bg-primary);
        }
        .landing-hero-media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .landing-hero-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 72% center;
        }
        .landing-hero-veil {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            98deg,
            var(--bg-primary) 0%,
            color-mix(in srgb, var(--bg-primary) 92%, transparent) 44%,
            color-mix(in srgb, var(--bg-primary) 42%, transparent) 72%,
            color-mix(in srgb, var(--bg-primary) 12%, transparent) 100%
          );
        }
        .landing-triage-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr) auto;
          align-items: center;
          gap: 1rem 2.5rem;
          padding: 1.6rem 0;
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          color: var(--text-primary);
          transition: padding-left 180ms var(--ease-out), color 180ms var(--ease-out);
        }
        .landing-triage-row:hover {
          padding-left: 0.65rem;
        }
        .landing-triage-row:hover .triage-arrow {
          transform: translateX(4px);
          color: var(--accent-primary);
        }
        .triage-arrow {
          color: var(--text-secondary);
          transition: transform 180ms var(--ease-out), color 180ms var(--ease-out);
        }
        .landing-night-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: center;
        }
        .landing-features-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2.25rem 3.5rem;
        }
        @media (max-width: 820px) {
          .landing-hero {
            min-height: 82svh;
            align-items: flex-end;
            padding-top: 6rem;
            padding-bottom: 3.5rem;
          }
          .landing-hero-veil {
            background: linear-gradient(
              180deg,
              color-mix(in srgb, var(--bg-primary) 28%, transparent) 0%,
              color-mix(in srgb, var(--bg-primary) 88%, transparent) 55%,
              var(--bg-primary) 100%
            );
          }
          .landing-triage-row {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 0.45rem 1rem;
          }
          .landing-triage-row .triage-desc {
            grid-column: 1 / -1;
          }
          .landing-night-grid,
          .landing-features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Opening Full-Bleed Editorial Hero */}
      <section className="landing-hero">
        <div className="landing-hero-media" aria-hidden="true">
          <img
            src="/images/hero-nordic-calm.jpg"
            alt=""
            className="night-dim"
            fetchPriority="high"
          />
          <div className="landing-hero-veil" />
        </div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1180px', width: '100%', margin: '0 auto' }}>
          <div style={{ maxWidth: '660px' }}>
            <h1 style={{
              fontSize: 'clamp(2.75rem, 6vw, 4.85rem)',
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.035em',
              color: 'var(--text-primary)',
              marginBottom: '1.35rem',
            }}>
              {l.headline}
            </h1>
            <p style={{
              fontSize: 'var(--text-body)',
              color: 'var(--text-secondary)',
              maxWidth: '46ch',
              marginBottom: '2rem',
            }}>
              {l.subheadline}
            </p>
            <Link to="/app" className="lulla-btn-primary">
              {l.cta}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Immediate Triage Index */}
      <section style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 4vw, 3rem)',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div style={{ maxWidth: '58ch', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.6rem' }}>
              {l.triageTitle}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
              {l.triageSubtitle}
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--border)' }}>
            {l.triageItems.map((item) => (
              <Link key={item.to} to={item.to} className="landing-triage-row">
                <h3 style={{ fontSize: 'var(--text-body)', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p className="triage-desc" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {item.desc}
                </p>
                <ArrowRight size={20} className="triage-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sleep-Safe Night Mode Editorial Feature */}
      <section style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 4vw, 3rem)',
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }} className="landing-night-grid">
          <div style={{
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            aspectRatio: '3 / 2',
          }}>
            <img
              src="/images/night-soothe.jpg"
              alt={l.nightSectionTitle}
              className="night-dim"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              loading="lazy"
            />
          </div>

          <div style={{ maxWidth: '52ch' }}>
            <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '1rem' }}>
              {l.nightSectionTitle}
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', fontSize: 'var(--text-body)' }}>
              {l.nightSectionBody}
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              className="lulla-btn-primary"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
              {isDark ? l.nightSectionActionOn : l.nightSectionActionOff}
            </button>
          </div>
        </div>
      </section>

      {/* Practical Capabilities Index */}
      <section style={{
        padding: 'clamp(4rem, 7vw, 6.5rem) clamp(1.25rem, 4vw, 3rem)',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
          <div style={{ maxWidth: '56ch', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.6rem' }}>
              {l.toolsTitle}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
              {l.toolsSubtitle}
            </p>
          </div>

          <div className="landing-features-grid">
            {features.map((f) => (
              <div key={f.title} style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.5rem' }}>
                  {f.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '48ch' }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calm Closing Reassurance & CTA */}
      <section style={{
        padding: 'clamp(4.5rem, 8vw, 7rem) clamp(1.25rem, 4vw, 3rem)',
        background: 'var(--accent-soft)',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.5rem)', marginBottom: '1rem' }}>
            {l.reassuranceTitle}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '58ch', marginBottom: '2rem' }}>
            {l.reassuranceBody}
          </p>
          <Link to="/app" className="lulla-btn-primary">
            {l.ctaBottomButton}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
