import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutGrid, Moon, BookOpen, Leaf, BookMarked, Heart, Wind, Activity, Baby, Settings, GraduationCap, Thermometer, ShieldCheck, CalendarCheck, Volume2, Compass } from 'lucide-react';
import MiniSoundBar from '../components/MiniSoundBar';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { db } from '../data/firebase';
import { useI18n } from '../data/i18n';
import { useAuth } from '../data/AuthContext';
import { useBabies } from '../data/useTrackerData';

function NavItem({ to, label, icon, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.7rem',
        padding: '0.62rem 0.9rem',
        borderRadius: '10px',
        textDecoration: 'none',
        fontSize: 'var(--text-sm)',
        fontWeight: isActive ? 600 : 500,
        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
        background: isActive ? 'var(--bg-subtle)' : 'transparent',
        transition: 'background-color 150ms var(--ease-out), color 150ms var(--ease-out)',
      })}
    >
      <span style={{ display: 'flex', color: 'var(--accent-primary)' }}>{icon}</span>
      {label}
    </NavLink>
  );
}

function OnboardingOverlay() {
  const { user } = useAuth();
  const { t } = useI18n();
  const bp = t.babyProfile;
  const ob = t.onboarding;
  const needsParentName = !user.displayName;
  const [parentName, setParentName] = useState('');
  const [babyName, setBabyName] = useState('');
  const [dob, setDob] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!babyName.trim()) return;
    if (needsParentName && !parentName.trim()) return;
    setBusy(true);
    try {
      if (needsParentName && parentName.trim()) {
        await updateProfile(user, { displayName: parentName.trim() });
        await updateDoc(doc(db, 'users', user.uid), { displayName: parentName.trim() });
      }
      const ref = await addDoc(collection(db, 'users', user.uid, 'babies'), {
        name: babyName.trim(), dateOfBirth: dob, createdAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'users', user.uid), { activeBabyId: ref.id });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1.5rem',
    }}>
      <div style={{
        maxWidth: 420, width: '100%', background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-xl)', padding: '2rem 1.75rem',
        border: '1px solid var(--border)',
      }}>
        <h2 style={{ fontSize: 'var(--text-heading)', color: 'var(--text-primary)', marginBottom: 8 }}>{ob.title}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 20, lineHeight: 1.55 }}>
          {needsParentName ? ob.body : ob.bodyBabyOnly}
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {needsParentName && (
            <div>
              <label style={labelStyle}>{ob.parentNameLabel}</label>
              <input
                autoFocus
                value={parentName}
                onChange={e => setParentName(e.target.value)}
                placeholder={ob.parentNamePlaceholder}
                required
                style={inputStyle}
              />
            </div>
          )}
          <div>
            <label style={labelStyle}>{bp.nameLabel}</label>
            <input
              autoFocus={!needsParentName}
              value={babyName}
              onChange={e => setBabyName(e.target.value)}
              placeholder={bp.namePlaceholder}
              required
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>{bp.dobLabel}</label>
            <input type="date" value={dob} onChange={e => setDob(e.target.value)} style={inputStyle} />
          </div>
          <button
            type="submit"
            disabled={busy || !babyName.trim()}
            className="lulla-btn-primary"
            style={{
              marginTop: 6, width: '100%', borderRadius: '12px',
              opacity: busy || !babyName.trim() ? 0.55 : 1,
              cursor: busy || !babyName.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            {busy ? bp.saving : bp.save}
          </button>
        </form>
      </div>
    </div>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: 'var(--text-sm)',
  fontWeight: 600,
  color: 'var(--text-primary)',
  marginBottom: 6,
};

const inputStyle = {
  width: '100%',
  padding: '0.65rem 0.9rem',
  borderRadius: '10px',
  border: '1px solid var(--border)',
  background: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  fontSize: 'var(--text-body)',
  outline: 'none',
  boxSizing: 'border-box',
};

export default function AppShell() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { babies, loading: babiesLoading } = useBabies();

  const GUIDE_ITEMS = [
    { to: '/app',         label: t.sidebar.overview || t.nav.overview, icon: <LayoutGrid size={17} />, end: true },
    { to: '/app/gratur',  label: t.sidebar.crying,   icon: <Moon size={17} /> },
    { to: '/app/svefn',   label: t.sidebar.sleep,    icon: <BookOpen size={17} /> },
    { to: '/app/faeding',  label: t.sidebar.feeding,  icon: <Leaf size={17} /> },
    { to: '/app/veikindi', label: t.sidebar.illness,  icon: <Thermometer size={17} /> },
    { to: '/app/oryggi',   label: t.sidebar.safety,   icon: <ShieldCheck size={17} /> },
    { to: '/app/skodanir', label: t.sidebar.checkups, icon: <CalendarCheck size={17} /> },
    { to: '/app/island',   label: t.sidebar.iceland,  icon: <Compass size={17} /> },
    { to: '/app/namskeid', label: t.sidebar.courses,  icon: <GraduationCap size={17} /> },
  ];

  const TRACKER_ITEMS = [
    { to: '/app/maelar/faeding', label: t.tracker.tabs.feeding,  icon: <Leaf size={17} /> },
    { to: '/app/maelar/svefn',   label: t.tracker.tabs.sleep,    icon: <Moon size={17} /> },
    { to: '/app/maelar/gratur',  label: t.tracker.tabs.crying,   icon: <Activity size={17} /> },
    { to: '/app/maelar/voxtur',  label: t.tracker.tabs.growth,   icon: <Baby size={17} /> },
    { to: '/app/maelar/mynstur', label: t.tracker.tabs.patterns, icon: <Activity size={17} /> },
  ];

  const OTHER_ITEMS = [
    { to: '/app/hljod',    label: t.sidebar.sounds,    icon: <Volume2 size={17} /> },
    { to: '/app/anda',     label: t.sidebar.breathing, icon: <Wind size={17} /> },
    { to: '/app/dagbok',   label: t.sidebar.diary,     icon: <BookMarked size={17} /> },
    { to: '/app/sjalfsum', label: t.sidebar.selfCare,  icon: <Heart size={17} /> },
  ];

  const MOBILE_NAV = [
    { to: '/app',                label: t.sidebar.overview || t.sidebar.heading, icon: <LayoutGrid size={19} />, end: true },
    { to: '/app/hljod',          label: t.sidebar.sounds,    icon: <Volume2 size={19} /> },
    { to: '/app/namskeid',       label: t.sidebar.courses,   icon: <GraduationCap size={19} /> },
    { to: '/app/anda',           label: t.sidebar.breathing, icon: <Wind size={19} /> },
    { to: '/app/maelar/faeding', label: t.tracker.title,     icon: <Activity size={19} /> },
  ];

  return (
    <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100svh - 64px)' }}>
      {user && !babiesLoading && babies.length === 0 && <OnboardingOverlay />}

      <aside className="desktop-sidebar" style={{
        width: 244,
        flexShrink: 0,
        borderRight: '1px solid var(--border)',
        padding: '1.75rem 1rem',
        background: 'var(--bg-secondary)',
        position: 'sticky',
        top: 64,
        height: 'calc(100svh - 64px)',
        overflowY: 'auto',
        display: 'none',
      }}>
        <p style={sectionLabel}>{t.sidebar.heading}</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '1.5rem' }}>
          {GUIDE_ITEMS.map(item => <NavItem key={item.to} {...item} />)}
        </nav>

        <p style={sectionLabel}>{t.overview?.quickToolsTitle || t.landing.featuresTitle}</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '1.5rem' }}>
          {OTHER_ITEMS.map(item => <NavItem key={item.to} {...item} />)}
        </nav>

        {user && (
          <>
            <p style={sectionLabel}>{t.tracker.title}</p>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '1.5rem' }}>
              {TRACKER_ITEMS.map(item => <NavItem key={item.to} {...item} />)}
            </nav>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <NavItem to="/app/barn" label={t.babyProfile.title} icon={<Baby size={17} />} />
              <NavItem to="/app/reikningur" label={t.account.title} icon={<Settings size={17} />} />
            </nav>
          </>
        )}
      </aside>

      <main style={{ flex: 1, minWidth: 0 }}>
        <Outlet />
      </main>

      <MiniSoundBar />

      <nav className="mobile-bottom-nav" aria-label="Flýtivalmynd" style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: 'var(--nav-bg)',
        backdropFilter: 'blur(18px) saturate(140%)',
        WebkitBackdropFilter: 'blur(18px) saturate(140%)',
        borderTop: '1px solid var(--border)',
        display: 'none',
        padding: '0.45rem 0.25rem calc(0.45rem + env(safe-area-inset-bottom, 0))',
        zIndex: 40,
      }}>
        {MOBILE_NAV.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => ({
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.22rem',
              padding: '0.35rem 0.25rem',
              textDecoration: 'none',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
              fontSize: '0.75rem',
              fontWeight: isActive ? 600 : 500,
              flex: 1,
              transition: 'color 150ms var(--ease-out)',
            })}
          >
            {icon}
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <style>{`
        @media (min-width: 820px) { .desktop-sidebar { display: block !important; } }
        @media (max-width: 819px) { .mobile-bottom-nav { display: flex !important; } main { padding-bottom: 84px; } }
      `}</style>
    </div>
  );
}

const sectionLabel = {
  fontSize: '0.8125rem',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  padding: '0 0.9rem',
  marginBottom: '0.45rem',
};
