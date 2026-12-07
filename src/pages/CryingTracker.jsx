import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../data/i18n';
import { useActiveBaby, useSubcollection } from '../data/useTrackerData';

const HELP_OPTIONS = ['swaddle', 'whiteNoise', 'walking', 'feeding', 'diaper', 'holding', 'nothing'];

export default function CryingTracker() {
  const { t, lang } = useI18n();
  const tr = t.tracker;
  const c = tr.crying;
  const { activeBabyId } = useActiveBaby();
  const { entries, error, add, remove } = useSubcollection(activeBabyId, 'cryings', 'startTime');

  const [duration, setDuration] = useState(10);
  const [helped, setHelped] = useState([]);
  const [helpedOther, setHelpedOther] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);

  const toggleHelp = (key) => {
    setHelped(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const handleLog = async () => {
    setBusy(true);
    try {
      await add({
        startTime: new Date().toISOString(),
        durationMin: duration,
        helped,
        ...(helpedOther ? { helpedOther } : {}),
        ...(notes ? { notes } : {}),
      });
      setHelped([]);
      setHelpedOther('');
      setNotes('');
      setDuration(10);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      <h3 style={headingStyle}>{c.title}</h3>

      {error && (
        <div style={errorBannerStyle}>{error.message || t.auth?.error}</div>
      )}

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>{c.duration}</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button type="button" onClick={() => setDuration(d => Math.max(5, d - 5))} style={stepperBtn}>−</button>
          <span className="tabular-nums" style={{ minWidth: 40, textAlign: 'center', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>{duration}</span>
          <button type="button" onClick={() => setDuration(d => d + 5)} style={stepperBtn}>+</button>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>min</span>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelStyle}>{c.whatHelped}</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {HELP_OPTIONS.map(key => {
            const active = helped.includes(key);
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleHelp(key)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: active ? '2px solid var(--accent-primary)' : '1px solid var(--border)',
                  background: active ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                  color: active ? 'var(--accent-primary)' : 'var(--text-primary)',
                  fontSize: '0.85rem',
                  fontWeight: active ? 600 : 500,
                  fontFamily: 'var(--font-sans)',
                  cursor: 'pointer',
                  transition: 'background-color 160ms var(--ease-out), border-color 160ms var(--ease-out)',
                }}
              >
                {c.helped[key]}
              </button>
            );
          })}
        </div>
      </div>

      <input
        value={helpedOther}
        onChange={e => setHelpedOther(e.target.value)}
        placeholder={c.otherLabel}
        style={{ ...inputStyle, width: '100%', marginBottom: 10 }}
      />

      <input
        value={notes}
        onChange={e => setNotes(e.target.value)}
        placeholder={tr.notesPlaceholder}
        style={{ ...inputStyle, width: '100%', marginBottom: 12 }}
      />

      <button
        type="button"
        onClick={handleLog}
        disabled={busy}
        className="lulla-btn-primary"
        style={{ ...logBtn, opacity: busy ? 0.6 : 1 }}
      >
        {busy ? tr.logging : tr.log}
      </button>

      <Link to="/app/gratur" style={{ display: 'inline-block', marginTop: 12, color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none' }}>
        {c.seeGuide}
      </Link>

      <h4 style={{ ...labelStyle, marginTop: 24, marginBottom: 10 }}>{tr.entries}</h4>
      {entries.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tr.noEntries}</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {entries.map(e => {
            const d = new Date(e.startTime);
            const locale = lang === 'is' ? 'is-IS' : lang === 'pl' ? 'pl-PL' : 'en-GB';
            const time = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
            const date = d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
            return (
              <div key={e.id} style={{
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                padding: '10px 14px',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <div style={{ flex: 1 }}>
                  <span className="tabular-nums" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{date} {time}</span>
                  <span className="tabular-nums" style={{ marginLeft: 8, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{e.durationMin} min</span>
                  {e.helped?.length > 0 && (
                    <div style={{ marginTop: 6, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {e.helped.map(h => (
                        <span key={h} style={{
                          fontSize: '0.75rem',
                          background: 'var(--warm-soft)',
                          border: '1px solid var(--border)',
                          padding: '2px 8px',
                          borderRadius: 999,
                          color: 'var(--text-primary)',
                        }}>
                          {c.helped[h] || h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button type="button" onClick={() => remove(e.id)} style={deleteBtn} aria-label="Delete"><Trash2 size={14} /></button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const headingStyle = { fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16, fontFamily: 'var(--font-sans)' };
const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'var(--font-sans)' };
const stepperBtn = { width: 40, height: 40, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-secondary)', fontSize: '1.2rem', cursor: 'pointer', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' };
const logBtn = { width: '100%', padding: '13px 16px', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' };
const deleteBtn = { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: 4 };
const errorBannerStyle = { marginBottom: 14, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--warm-soft)', border: '1px solid var(--border)', color: 'var(--warm-accent)', fontSize: '0.85rem' };
