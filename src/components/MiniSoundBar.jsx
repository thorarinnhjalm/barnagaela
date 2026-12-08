import { Link, useLocation } from 'react-router-dom';
import { Volume2, Square } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useSound } from '../data/SoundContext';

const LABELS = {
  is: {
    open: 'Opna svefnhljóð',
    stop: 'Stöðva',
    sounds: {
      brown: 'Brúnt suð',
      pink: 'Bleikt suð',
      ocean: 'Haföldur',
      womb: 'Móðurkviður',
    },
  },
  en: {
    open: 'Open sleep sounds',
    stop: 'Stop',
    sounds: {
      brown: 'Brown noise',
      pink: 'Pink noise',
      ocean: 'Ocean waves',
      womb: 'Womb',
    },
  },
  pl: {
    open: 'Otwórz dźwięki do snu',
    stop: 'Zatrzymaj',
    sounds: {
      brown: 'Brązowy szum',
      pink: 'Różowy szum',
      ocean: 'Fale oceanu',
      womb: 'Łono mamy',
    },
  },
};

function formatCountdown(totalSeconds) {
  if (totalSeconds === null || totalSeconds === undefined) return '';
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function MiniSoundBar() {
  const { pathname } = useLocation();
  const { lang } = useI18n();
  const { isPlaying, activeSound, remainingSeconds, stop } = useSound();

  if (!isPlaying || pathname === '/app/hljod') {
    return null;
  }

  const l = LABELS[lang] || LABELS.is;
  const soundName = l.sounds[activeSound] || l.sounds.brown;

  return (
    <>
      <aside
        className="lulla-mini-sound-bar fade-in"
        aria-label={soundName}
        style={{
          position: 'fixed',
          zIndex: 45,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          padding: '0.55rem 0.65rem 0.55rem 0.9rem',
          borderRadius: '16px',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.14)',
        }}
      >
        <Link
          to="/app/hljod"
          aria-label={l.open}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            flex: 1,
            minWidth: 0,
            textDecoration: 'none',
            color: 'var(--text-primary)',
            padding: '0.2rem 0',
          }}
        >
          <span
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'var(--accent-soft)',
              color: 'var(--accent-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Volume2 size={17} />
          </span>

          <span
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.55rem',
              minWidth: 0,
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {soundName}
            </span>
            {remainingSeconds !== null && (
              <span
                className="tabular-nums"
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  flexShrink: 0,
                }}
              >
                {formatCountdown(remainingSeconds)}
              </span>
            )}
          </span>
        </Link>

        <button
          type="button"
          onClick={stop}
          aria-label={l.stop}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.45rem 0.8rem',
            minHeight: '36px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.8125rem',
            fontWeight: 600,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <Square size={13} fill="currentColor" strokeWidth={1.8} />
          <span>{l.stop}</span>
        </button>
      </aside>

      <style>{`
        .lulla-mini-sound-bar {
          left: 12px;
          right: 12px;
          bottom: calc(74px + env(safe-area-inset-bottom, 0px));
        }
        @media (min-width: 820px) {
          .lulla-mini-sound-bar {
            left: auto;
            right: 24px;
            bottom: 24px;
            min-width: 280px;
            max-width: 360px;
          }
        }
      `}</style>
    </>
  );
}
