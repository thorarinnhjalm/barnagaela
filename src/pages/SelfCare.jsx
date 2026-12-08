import { Phone } from 'lucide-react';
import { useI18n } from '../data/i18n';

export default function SelfCare() {
  const { t } = useI18n();
  const sc = t.selfCare;

  return (
    <div className="fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
      <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', marginBottom: '0.85rem' }}>
        {sc.title}
      </h1>

      <p style={{
        color: 'var(--text-secondary)',
        fontSize: 'var(--text-body)',
        maxWidth: '60ch',
        marginBottom: '2.5rem',
      }}>
        {sc.intro}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.75rem 2.5rem',
        marginBottom: '3rem',
      }}>
        {sc.items.map(item => (
          <div key={item.id} style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border)' }}>
            <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.45rem' }}>
              {item.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <section style={{
        background: 'var(--warm-soft)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
      }}>
        <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.5rem' }}>{sc.ctaTitle}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '58ch', marginBottom: '1.25rem' }}>
          {sc.ctaBody}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          <a href="tel:1700" className="lulla-btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: 'var(--text-sm)' }}>
            <Phone size={15} /> {t.topics.callHelpline}
          </a>
          <a
            href="tel:112"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--warm-accent)',
              fontWeight: 600,
              fontSize: 'var(--text-sm)',
              textDecoration: 'underline',
            }}
          >
            <Phone size={15} /> {t.topics.callEmergency}
          </a>
        </div>
      </section>
    </div>
  );
}
