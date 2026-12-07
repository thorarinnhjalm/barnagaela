import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, LogOut, Moon, Sun, Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useI18n } from '../data/i18n';
import { useAuth, signOut } from '../data/AuthContext';
import { useTheme } from '../data/ThemeContext';

const LANG_FLAGS = { is: 'IS', en: 'EN', pl: 'PL' };

export default function Nav() {
  const { pathname } = useLocation();
  const { t, lang, setLang, locales } = useI18n();
  const { user, loading } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const isApp = pathname.startsWith('/app');
  const isLanding = pathname === '/';
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMobileMenuOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  function cycleLang() {
    const idx = locales.indexOf(lang);
    setLang(locales[(idx + 1) % locales.length]);
  }

  const nightLabel = isDark
    ? (t.nav?.dayMode || 'Dagstilling')
    : (t.nav?.nightMode || 'Næturstilling');

  return (
    <>
      <style>{`
        .lulla-nav {
          top: 0;
          left: 0;
          right: 0;
          z-index: 60;
          padding: 0 clamp(1rem, 3vw, 2rem);
          transition: background-color 200ms var(--ease-out), border-color 200ms var(--ease-out);
        }
        .lulla-nav-inner {
          max-width: 1180px;
          margin: 0 auto;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .nav-desktop-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .nav-desktop-actions {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .nav-mobile-toggle {
          display: none;
        }
        .night-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.42rem 0.78rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: var(--text-sm);
          font-weight: 500;
          cursor: pointer;
          transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out);
        }
        .night-toggle-btn:hover {
          background: var(--bg-subtle);
          border-color: var(--accent-primary);
        }
        @media (max-width: 820px) {
          .nav-desktop-links,
          .hide-on-mobile {
            display: none !important;
          }
          .night-toggle-label {
            display: none;
          }
          .night-toggle-btn {
            padding: 0.45rem 0.55rem;
          }
          .nav-mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            background: none;
            border: none;
            padding: 6px;
            cursor: pointer;
            color: var(--text-primary);
          }
        }
      `}</style>

      <header
        className="lulla-nav"
        style={{
          position: isLanding ? 'fixed' : 'sticky',
          background: isLanding && !scrolled ? 'transparent' : 'var(--nav-bg)',
          borderBottom: isLanding && !scrolled ? '1px solid transparent' : '1px solid var(--border)',
          backdropFilter: isLanding && !scrolled ? 'none' : 'blur(16px) saturate(140%)',
          WebkitBackdropFilter: isLanding && !scrolled ? 'none' : 'blur(16px) saturate(140%)',
        }}
      >
        <div className="lulla-nav-inner">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              textDecoration: 'none',
              color: 'var(--text-primary)',
            }}
          >
            <span
              style={{
                fontWeight: 800,
                fontSize: '1.35rem',
                letterSpacing: '-0.04em',
                lineHeight: 1,
              }}
            >
              Lúlla
            </span>
          </Link>

          {!isApp && (
            <nav className="nav-desktop-links" aria-label="Aðalvalmynd">
              <Link to="/app/gratur" style={navLinkStyle}>{t.sidebar.crying}</Link>
              <Link to="/app/svefn" style={navLinkStyle}>{t.sidebar.sleep}</Link>
              <Link to="/app/faeding" style={navLinkStyle}>{t.sidebar.feeding}</Link>
              <Link to="/app/namskeid" style={navLinkStyle}>{t.sidebar.courses}</Link>
              <Link to="/app/anda" style={navLinkStyle}>{t.sidebar.breathing}</Link>
            </nav>
          )}

          <div className="nav-desktop-actions">
            <button
              type="button"
              className="night-toggle-btn"
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={nightLabel}
              title={nightLabel}
            >
              {isDark ? <Sun size={16} color="var(--accent-primary)" /> : <Moon size={16} color="var(--accent-primary)" />}
              <span className="night-toggle-label">{nightLabel}</span>
            </button>

            <button
              type="button"
              className="hide-on-mobile"
              onClick={cycleLang}
              style={{
                background: 'transparent',
                border: '1px solid var(--border)',
                borderRadius: '999px',
                padding: '0.42rem 0.7rem',
                cursor: 'pointer',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                transition: 'border-color 160ms var(--ease-out), color 160ms var(--ease-out)',
              }}
              title={t.langLabel}
            >
              {LANG_FLAGS[lang]}
            </button>

            <div className="hide-on-mobile">
              {!isApp ? (
                <Link
                  to="/app"
                  className="lulla-btn-primary"
                  style={{ padding: '0.48rem 1.15rem', fontSize: 'var(--text-sm)' }}
                >
                  {t.nav.openGuide}
                </Link>
              ) : (
                <Link to="/" style={navLinkStyle}>
                  {t.nav.home}
                </Link>
              )}
            </div>

            <div className="hide-on-mobile">
              {!loading && <UserButton user={user} t={t} />}
            </div>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Valmynd"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          ref={menuRef}
          style={{
            position: 'fixed',
            top: '64px',
            left: 0,
            right: 0,
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            padding: '1.25rem 1.5rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            boxShadow: '0 16px 36px rgba(0, 0, 0, 0.14)',
            zIndex: 55,
          }}
        >
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              ...mobileItemStyle,
              justifyContent: 'space-between',
            }}
          >
            <span>{nightLabel}</span>
            {isDark ? <Sun size={18} color="var(--accent-primary)" /> : <Moon size={18} color="var(--accent-primary)" />}
          </button>

          <button
            type="button"
            onClick={cycleLang}
            style={{
              ...mobileItemStyle,
              justifyContent: 'space-between',
            }}
          >
            <span>Tungumál / Language</span>
            <strong>{LANG_FLAGS[lang]}</strong>
          </button>

          {!isApp ? (
            <Link
              to="/app"
              onClick={() => setMobileMenuOpen(false)}
              className="lulla-btn-primary"
              style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '12px' }}
            >
              {t.nav.openGuide}
            </Link>
          ) : (
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              style={{ ...mobileItemStyle, justifyContent: 'center', textDecoration: 'none' }}
            >
              {t.nav.home}
            </Link>
          )}

          <div style={{ height: 1, background: 'var(--border)', margin: '0.25rem 0' }} />

          {!user ? (
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(false); navigate('/app/maelar'); }}
              style={{ ...mobileItemStyle, justifyContent: 'center' }}
            >
              <User size={16} /> {t.auth.signIn}
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', textAlign: 'center', paddingBottom: '0.25rem' }}>
                {t.account.signedInAs} <strong>{user.displayName || user.email}</strong>
              </div>
              <button type="button" onClick={() => { setMobileMenuOpen(false); navigate('/app/barn'); }} style={{ ...mobileItemStyle, justifyContent: 'center' }}>
                {t.babyProfile.title}
              </button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); navigate('/app/reikningur'); }} style={{ ...mobileItemStyle, justifyContent: 'center' }}>
                {t.account.title}
              </button>
              <button
                type="button"
                onClick={async () => { await signOut(); setMobileMenuOpen(false); }}
                style={{ ...mobileItemStyle, justifyContent: 'center', color: 'var(--warm-accent)' }}
              >
                <LogOut size={16} /> {t.auth.signOut}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

const navLinkStyle = {
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  fontSize: 'var(--text-sm)',
  fontWeight: 500,
  transition: 'color 160ms var(--ease-out)',
};

const mobileItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  width: '100%',
  padding: '0.75rem 1rem',
  background: 'var(--bg-subtle)',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  cursor: 'pointer',
  fontSize: 'var(--text-body)',
  fontWeight: 500,
  color: 'var(--text-primary)',
};

function UserButton({ user, t }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => navigate('/app/maelar')}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '0.42rem 0.9rem',
          borderRadius: 999,
          border: '1px solid var(--border)',
          background: 'transparent',
          cursor: 'pointer',
          fontSize: 'var(--text-sm)',
          fontWeight: 500,
          color: 'var(--text-primary)',
          transition: 'background-color 160ms var(--ease-out)',
        }}
      >
        <User size={15} />
        {t.auth.signIn}
      </button>
    );
  }

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={t.account.title}
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '1.5px solid var(--border)',
          padding: 0,
          cursor: 'pointer',
          overflow: 'hidden',
          background: 'var(--bg-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {user.photoURL
          ? <img src={user.photoURL} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <User size={17} color="var(--text-primary)" />
        }
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          right: 0,
          top: '100%',
          marginTop: 8,
          background: 'var(--bg-secondary)',
          borderRadius: 14,
          border: '1px solid var(--border)',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.14)',
          minWidth: 210,
          overflow: 'hidden',
          zIndex: 100,
        }}>
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{user.displayName || user.email}</div>
            {user.displayName && <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{user.email}</div>}
          </div>
          <button type="button" onClick={() => { setOpen(false); navigate('/app/barn'); }} style={dropItem}>
            {t.babyProfile.title}
          </button>
          <button type="button" onClick={() => { setOpen(false); navigate('/app/reikningur'); }} style={dropItem}>
            {t.account.title}
          </button>
          <button
            type="button"
            onClick={async () => { await signOut(); setOpen(false); }}
            style={{ ...dropItem, color: 'var(--warm-accent)', borderTop: '1px solid var(--border)' }}
          >
            <LogOut size={14} /> {t.auth.signOut}
          </button>
        </div>
      )}
    </div>
  );
}

const dropItem = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  width: '100%',
  padding: '10px 16px',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: 'var(--text-sm)',
  color: 'var(--text-primary)',
  textAlign: 'left',
  fontWeight: 500,
};
