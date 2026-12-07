import { Link } from 'react-router-dom';
import { useI18n } from '../data/i18n';

export default function Footer() {
  const { t } = useI18n();
  const f = t.footer;

  const links = [
    { to: '/app/gratur', label: t.sidebar.crying },
    { to: '/app/svefn', label: t.sidebar.sleep },
    { to: '/app/faeding', label: t.sidebar.feeding },
    { to: '/app/veikindi', label: t.sidebar.illness },
    { to: '/app/oryggi', label: t.sidebar.safety },
    { to: '/app/skodanir', label: t.sidebar.checkups },
    { to: '/app/island', label: t.sidebar.iceland },
    { to: '/app/hljod', label: t.sidebar.sounds },
    { to: '/app/namskeid', label: t.sidebar.courses },
    { to: '/app/anda', label: t.sidebar.breathing },
    { to: '/app/dagbok', label: t.sidebar.diary },
    { to: '/app/sjalfsum', label: t.sidebar.selfCare },
  ];

  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      color: 'var(--text-secondary)',
      padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)',
      marginTop: 'auto',
    }}>
      <div style={{
        maxWidth: '1180px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '2.5rem',
      }}>
        <div>
          <div style={{
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '-0.04em',
            color: 'var(--text-primary)',
            marginBottom: '0.65rem',
          }}>
            Lúlla
          </div>
          <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65, maxWidth: '30ch' }}>
            {f.description}
          </p>
        </div>

        <div>
          <div style={{
            color: 'var(--text-primary)',
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
            marginBottom: '0.75rem',
          }}>
            {f.contentHeading}
          </div>
          <ul style={{
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.45rem 1.25rem',
          }}>
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  style={{
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: 'var(--text-sm)',
                    transition: 'color 160ms var(--ease-out)',
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
            {f.disclaimer}
          </p>
        </div>
      </div>

      <div style={{
        maxWidth: '1180px',
        margin: '2.25rem auto 0',
        paddingTop: '1.5rem',
        borderTop: '1px solid var(--border)',
        fontSize: 'var(--text-sm)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.75rem',
      }}>
        <span>© {new Date().getFullYear()} Lúlla · {f.copyright}</span>
        <Link to="/skilmalar" style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}>
          {f.termsLink || 'Notkunarskilmálar og persónuvernd'}
        </Link>
      </div>
    </footer>
  );
}
