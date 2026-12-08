import BreathingButton from '../components/BreathingButton';
import { useI18n } from '../data/i18n';

export default function Breathing() {
  const { t } = useI18n();
  const b = t.breathing;

  return (
    <div className="fade-in" style={{ maxWidth: '620px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
      <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', marginBottom: '0.85rem' }}>
        {b.title}
      </h1>

      <p style={{ marginBottom: '2.25rem', color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '52ch' }}>
        {b.intro}
      </p>

      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'clamp(2.25rem, 5vw, 3.25rem) 1.5rem 2.25rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <BreathingButton size={240} />
      </div>

      <div style={{
        marginTop: '1.5rem',
        padding: '1.4rem 1.5rem',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--accent-soft)',
        border: '1px solid var(--border)',
      }}>
        <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.35rem' }}>
          {b.whyTitle}
        </h2>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '56ch' }}>
          {b.whyBody}
        </p>
      </div>
    </div>
  );
}
