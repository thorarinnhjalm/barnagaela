import { Moon, CloudRain, Waves, Heart, Play, Pause, Volume2, Volume1, VolumeX, Clock, ShieldCheck } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useSound } from '../data/SoundContext';

const COPY = {
  is: {
    eyebrow: 'Svefnhljóð · Ótengt neti',
    title: 'Hvít hljóð',
    subtitle: 'Mjúk, samfelld hljóð án auglýsinga sem róa barnið og dempa umhverfishljóð.',
    playing: 'Í spilun',
    paused: 'Tilbúið',
    fadingOut: 'Deyfist mjúklega…',
    play: 'Spila',
    pause: 'Stöðva',
    volumeLabel: 'Hljóðstyrkur',
    timerLabel: 'Svefntími',
    continuous: 'Stöðugt',
    minUnit: 'mín',
    safetyTitle: 'Örugg notkun við svefn',
    safetyBody: 'Haltu hljóðstyrknum um 50 dB (líkt og mjúkri sturtu) og hafðu tækið að minnsta kosti 2 metra frá höfði barnsins.',
    sounds: {
      brown: {
        name: 'Brúnt suð',
        desc: 'Djúpt og hlýtt suð, afar gott fyrir svefn.',
      },
      pink: {
        name: 'Bleikt suð',
        desc: 'Mjúkt jafnvægishljóð líkt og hæg rigning.',
      },
      ocean: {
        name: 'Haföldur',
        desc: 'Hægar, taktföst öldur sem falla og hjaðna.',
      },
      womb: {
        name: 'Móðurkviður',
        desc: 'Djúpt, taktfast suð með mildum hjartslætti.',
      },
    },
  },
  en: {
    eyebrow: 'Sleep sounds · 100% offline',
    title: 'White Noise',
    subtitle: 'Soft, ad-free bedside sounds that soothe your baby and mask sudden room noise.',
    playing: 'Playing',
    paused: 'Ready',
    fadingOut: 'Fading out gently…',
    play: 'Play',
    pause: 'Pause',
    volumeLabel: 'Volume',
    timerLabel: 'Sleep timer',
    continuous: 'Continuous',
    minUnit: 'min',
    safetyTitle: 'Safe bedside listening',
    safetyBody: 'Keep volume around 50 dB (like a soft shower) and place the device at least 2 meters away from your baby’s head.',
    sounds: {
      brown: {
        name: 'Brown noise',
        desc: 'Deep, warm low-frequency rumble ideal for sleep.',
      },
      pink: {
        name: 'Pink noise',
        desc: 'Soft, balanced sound like gentle steady rain.',
      },
      ocean: {
        name: 'Ocean waves',
        desc: 'Slow, calming waves rising and ebbing gently.',
      },
      womb: {
        name: 'Womb',
        desc: 'Deep muffled shushing with a soft heartbeat rumble.',
      },
    },
  },
  pl: {
    eyebrow: 'Dźwięki do snu · 100% offline',
    title: 'Biały szum',
    subtitle: 'Łagodne dźwięki bez reklam, które wyciszają dziecko i maskują nagłe odgłosy.',
    playing: 'Odtwarzanie',
    paused: 'Gotowe',
    fadingOut: 'Delikatne wyciszanie…',
    play: 'Odtwórz',
    pause: 'Zatrzymaj',
    volumeLabel: 'Głośność',
    timerLabel: 'Wyłącznik czasowy',
    continuous: 'Ciągły',
    minUnit: 'min',
    safetyTitle: 'Bezpieczne słuchanie',
    safetyBody: 'Utrzymuj głośność około 50 dB (jak cichy prysznic) i umieść urządzenie co najmniej 2 metry od główki dziecka.',
    sounds: {
      brown: {
        name: 'Brązowy szum',
        desc: 'Głęboki, ciepły szum idealny do usypiania.',
      },
      pink: {
        name: 'Różowy szum',
        desc: 'Miękki, równomierny dźwięk jak delikatny deszcz.',
      },
      ocean: {
        name: 'Fale oceanu',
        desc: 'Powolne, kojące fale o spokojnym rytmie.',
      },
      womb: {
        name: 'Łono mamy',
        desc: 'Głębokie, rytmiczne szumienie z cichym biciem serca.',
      },
    },
  },
};

const SOUND_CARDS = [
  { id: 'brown', Icon: Moon },
  { id: 'pink', Icon: CloudRain },
  { id: 'ocean', Icon: Waves },
  { id: 'womb', Icon: Heart },
];

const TIMER_OPTIONS = [15, 30, 60, null];

function formatCountdown(totalSeconds) {
  if (totalSeconds === null || totalSeconds === undefined) return '';
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function WhiteNoise() {
  const { lang } = useI18n();
  const c = COPY[lang] || COPY.is;

  const {
    isPlaying,
    activeSound,
    volume,
    timerMinutes,
    remainingSeconds,
    toggle,
    setVolume,
    setTimer,
  } = useSound();

  const activeMeta = c.sounds[activeSound] || c.sounds.brown;
  const volumePercent = Math.round(volume * 100);
  const isFadingOut = isPlaying && remainingSeconds !== null && remainingSeconds <= 30;

  const VolumeIcon = volume <= 0.01 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <div
      className="fade-in"
      style={{
        maxWidth: '640px',
        margin: '0 auto',
        padding: 'clamp(1.75rem, 4vw, 3rem) clamp(1.25rem, 3vw, 2rem) 2.5rem',
      }}
    >
      <p
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
          color: 'var(--accent-primary)',
          marginBottom: '0.45rem',
          letterSpacing: '0.01em',
        }}
      >
        {c.eyebrow}
      </p>

      <h1 style={{ fontSize: 'clamp(2rem, 4.8vw, 2.75rem)', marginBottom: '0.65rem' }}>
        {c.title}
      </h1>

      <p
        style={{
          marginBottom: '1.75rem',
          color: 'var(--text-secondary)',
          fontSize: 'var(--text-body)',
          maxWidth: '52ch',
        }}
      >
        {c.subtitle}
      </p>

      {/* 4 Large One-Handed Sound Tiles */}
      <div
        role="group"
        aria-label={c.title}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '0.85rem',
          marginBottom: '1.25rem',
        }}
      >
        {SOUND_CARDS.map(({ id, Icon }) => {
          const info = c.sounds[id];
          const isSelected = activeSound === id;
          const isThisPlaying = isPlaying && isSelected;

          return (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              aria-pressed={isThisPlaying}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                textAlign: 'left',
                minHeight: '126px',
                padding: '1.15rem 1.15rem 1.1rem',
                borderRadius: 'var(--radius-lg)',
                background: isSelected ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                border: `1.5px solid ${isSelected ? 'var(--accent-primary)' : 'var(--border)'}`,
                color: 'var(--text-primary)',
                cursor: 'pointer',
                transition: 'background-color 180ms var(--ease-out), border-color 180ms var(--ease-out), transform 140ms var(--ease-out)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.85rem',
                }}
              >
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: isThisPlaying ? 'var(--accent-primary)' : 'var(--bg-subtle)',
                    color: isThisPlaying ? 'var(--btn-text)' : 'var(--accent-primary)',
                    transition: 'background-color 180ms var(--ease-out), color 180ms var(--ease-out)',
                  }}
                >
                  <Icon size={20} strokeWidth={1.9} />
                </span>

                {isThisPlaying && (
                  <span
                    className="lulla-sound-pulse"
                    aria-hidden="true"
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '999px',
                      background: 'var(--accent-primary)',
                    }}
                  />
                )}
              </div>

              <div>
                <div
                  style={{
                    fontSize: 'var(--text-body)',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '0.2rem',
                    lineHeight: 1.25,
                  }}
                >
                  {info.name}
                </div>
                <div
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                  }}
                >
                  {info.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Bedside Control Surface */}
      <div
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {/* Now Playing Status + Primary Play/Pause Button */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: isPlaying ? 'var(--accent-primary)' : 'var(--text-secondary)',
                marginBottom: '0.2rem',
              }}
            >
              {isFadingOut ? c.fadingOut : isPlaying ? c.playing : c.paused}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.65rem',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                }}
              >
                {activeMeta.name}
              </span>
              {remainingSeconds !== null && (
                <span
                  className="tabular-nums"
                  style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {formatCountdown(remainingSeconds)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggle()}
            className="lulla-btn-primary"
            style={{
              minWidth: '148px',
              minHeight: '52px',
              padding: '0.85rem 1.6rem',
            }}
          >
            {isPlaying ? <Pause size={20} strokeWidth={2.2} /> : <Play size={20} strokeWidth={2.2} />}
            <span>{isPlaying ? c.pause : c.play}</span>
          </button>
        </div>

        {/* Volume Slider */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 'var(--text-sm)',
            }}
          >
            <label
              htmlFor="lulla-volume-slider"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              <VolumeIcon size={17} style={{ color: 'var(--accent-primary)' }} />
              {c.volumeLabel}
            </label>
            <span
              className="tabular-nums"
              style={{ fontWeight: 600, color: 'var(--text-secondary)' }}
            >
              {volumePercent}%
            </span>
          </div>

          <input
            id="lulla-volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label={c.volumeLabel}
            className="lulla-range-slider"
          />
        </div>

        {/* Sleep Timer Segmented Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 'var(--text-sm)',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              <Clock size={16} style={{ color: 'var(--accent-primary)' }} />
              {c.timerLabel}
            </span>
            {remainingSeconds !== null && (
              <span
                className="tabular-nums"
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--accent-primary)',
                }}
              >
                {formatCountdown(remainingSeconds)}
              </span>
            )}
          </div>

          <div
            className="lulla-segmented"
            role="tablist"
            aria-label={c.timerLabel}
            style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}
          >
            {TIMER_OPTIONS.map((mins) => {
              const selected = timerMinutes === mins;
              const label = mins === null ? c.continuous : `${mins} ${c.minUnit}`;
              return (
                <button
                  key={mins === null ? 'continuous' : mins}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setTimer(mins)}
                  style={{
                    minHeight: '42px',
                    padding: '0.5rem 0.4rem',
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Calm Safety Reminder */}
      <div
        style={{
          marginTop: '1.25rem',
          padding: '1.25rem 1.35rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--accent-soft)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.85rem',
        }}
      >
        <ShieldCheck
          size={20}
          style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '0.15rem' }}
        />
        <div>
          <h2
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: '0.25rem',
            }}
          >
            {c.safetyTitle}
          </h2>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
              maxWidth: '54ch',
            }}
          >
            {c.safetyBody}
          </p>
        </div>
      </div>

      <style>{`
        .lulla-range-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 999px;
          background: var(--bg-subtle);
          border: 1px solid var(--border);
          outline: none;
          cursor: pointer;
        }
        .lulla-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: var(--accent-primary);
          border: 3px solid var(--bg-secondary);
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
          cursor: pointer;
          transition: transform 140ms var(--ease-out);
        }
        .lulla-range-slider::-webkit-slider-thumb:active {
          transform: scale(1.08);
        }
        .lulla-range-slider::-moz-range-thumb {
          width: 26px;
          height: 26px;
          border-radius: 999px;
          background: var(--accent-primary);
          border: 3px solid var(--bg-secondary);
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
          cursor: pointer;
        }
        @keyframes lullaSoundPulse {
          0%, 100% { opacity: 0.45; transform: scale(0.92); }
          50% { opacity: 1; transform: scale(1.12); }
        }
        .lulla-sound-pulse {
          animation: lullaSoundPulse 2.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
