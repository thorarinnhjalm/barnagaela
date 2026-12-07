import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useI18n } from '../data/i18n';
import { useActiveBaby } from '../data/useTrackerData';
import AuthGate from '../components/AuthGate';
import BabySwitcher from '../components/BabySwitcher';

export default function TrackerShell() {
  return (
    <AuthGate>
      <TrackerShellInner />
    </AuthGate>
  );
}

function TrackerShellInner() {
  const { t } = useI18n();
  const tr = t.tracker;
  const { activeBaby, loading, error } = useActiveBaby();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div style={{ maxWidth: 480, margin: '3rem auto', textAlign: 'center', padding: '2rem 1.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
        …
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        maxWidth: 480,
        margin: '3rem auto',
        textAlign: 'center',
        padding: '1.5rem',
        background: 'var(--warm-soft)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        color: 'var(--warm-accent)',
        fontSize: '0.92rem',
      }}>
        {error.message || t.auth?.error}
      </div>
    );
  }

  if (!activeBaby) {
    return (
      <div style={{
        maxWidth: 480,
        margin: '3rem auto',
        textAlign: 'center',
        padding: '2rem 1.5rem',
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border)',
      }}>
        <p style={{ color: 'var(--text-primary)', marginBottom: 10, fontSize: '1.05rem', fontWeight: 600 }}>{t.babyProfile.noBabies}</p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 24 }}>{t.babyProfile.addFirst}</p>
        <button
          type="button"
          onClick={() => navigate('/app/barn')}
          className="lulla-btn-primary"
          style={{ borderRadius: 'var(--radius-md)', padding: '12px 24px', fontSize: '0.95rem' }}
        >
          {t.babyProfile.addTitle}
        </button>
      </div>
    );
  }

  const tabs = [
    { path: 'faeding', label: tr.tabs.feeding },
    { path: 'svefn',   label: tr.tabs.sleep },
    { path: 'gratur',  label: tr.tabs.crying },
    { path: 'voxtur',  label: tr.tabs.growth },
    { path: 'mynstur', label: tr.tabs.patterns },
  ];

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 'clamp(1.5rem, 4vw, 2.5rem) 1rem', fontFamily: 'var(--font-sans)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0 }}>{activeBaby.name}</h2>
        <BabySwitcher />
      </div>

      <nav style={{
        display: 'flex',
        gap: 4,
        overflowX: 'auto',
        padding: 4,
        marginBottom: 24,
        background: 'var(--bg-subtle)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border)',
      }}>
        {tabs.map(tab => (
          <NavLink key={tab.path} to={`/app/maelar/${tab.path}`}
            style={({ isActive }) => ({
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: isActive ? 'var(--bg-secondary)' : 'transparent',
              color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: isActive ? 600 : 500,
              textDecoration: 'none',
              fontFamily: 'var(--font-sans)',
              whiteSpace: 'nowrap',
              boxShadow: isActive ? '0 1px 3px var(--espresso-faint)' : 'none',
              transition: 'background-color 160ms var(--ease-out), color 160ms var(--ease-out)',
            })}
          >{tab.label}</NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}
