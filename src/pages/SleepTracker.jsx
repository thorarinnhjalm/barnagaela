import { useState, useEffect, useRef } from 'react';
import { Trash2, Moon, Sun } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useActiveBaby, useSubcollection } from '../data/useTrackerData';

export default function SleepTracker() {
  const { t, lang } = useI18n();
  const tr = t.tracker;
  const s = tr.sleep;
  const { activeBabyId } = useActiveBaby();
  const { entries, error, add, remove, update } = useSubcollection(activeBabyId, 'sleeps', 'startTime');

  const activeSleep = entries.find(e => !e.endTime);
  const [elapsed, setElapsed] = useState(0);
  const [showManual, setShowManual] = useState(false);
  const [manualStart, setManualStart] = useState('');
  const [manualEnd, setManualEnd] = useState('');
  const [notes, setNotes] = useState('');
  const intervalRef = useRef(null);

  useEffect(() => {
    if (activeSleep) {
      const tick = () => {
        const start = new Date(activeSleep.startTime);
        setElapsed(Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000)));
      };
      tick();
      intervalRef.current = setInterval(tick, 1000);
      return () => clearInterval(intervalRef.current);
    } else {
      setElapsed(0);
    }
  }, [activeSleep]);

  const handleStart = async () => {
    await add({ startTime: new Date().toISOString(), endTime: null, durationMin: null, notes: '' });
  };

  const handleStop = async () => {
    if (!activeSleep) return;
    const start = new Date(activeSleep.startTime);
    const end = new Date();
    const dur = Math.round((end - start) / 60000);
    await update(activeSleep.id, { endTime: end.toISOString(), durationMin: dur });
  };

  const handleManual = async (e) => {
    e.preventDefault();
    const start = new Date(manualStart);
    const end = new Date(manualEnd);
    const dur = Math.round((end - start) / 60000);
    if (dur <= 0) return;
    await add({ startTime: start.toISOString(), endTime: end.toISOString(), durationMin: dur, notes });
    setManualStart('');
    setManualEnd('');
    setNotes('');
    setShowManual(false);
  };

  const fmtElapsed = () => {
    const h = Math.floor(elapsed / 3600);
    const m = Math.floor((elapsed % 3600) / 60);
    const sec = elapsed % 60;
    return `${h > 0 ? h + s.hours + ' ' : ''}${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const todayTotal = entries.filter(e => {
    if (!e.durationMin) return false;
    const d = new Date(e.startTime);
    return d.toDateString() === new Date().toDateString();
  }).reduce((sum, e) => sum + (e.durationMin || 0), 0);

  const totalH = Math.floor(todayTotal / 60);
  const totalM = todayTotal % 60;

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      {error && (
        <div style={errorBannerStyle}>{error.message || t.auth?.error}</div>
      )}

      <div style={{ textAlign: 'center', padding: '1.75rem 0', marginBottom: 20 }}>
        <button
          type="button"
          onClick={activeSleep ? handleStop : handleStart}
          style={{
            width: 160,
            height: 160,
            borderRadius: '50%',
            border: activeSleep ? '6px solid var(--warm-soft)' : '6px solid var(--accent-soft)',
            cursor: 'pointer',
            background: activeSleep ? 'var(--warm-accent)' : 'var(--accent-primary)',
            color: 'var(--btn-text)',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 10px 28px -8px var(--espresso-faint)',
            transition: 'background-color 220ms var(--ease-out), transform 160ms var(--ease-out)',
          }}
        >
          {activeSleep ? <Sun size={28} /> : <Moon size={28} />}
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', fontWeight: 700, marginTop: 8, letterSpacing: '-0.01em' }}>
            {activeSleep ? s.stop : s.start}
          </span>
        </button>

        {activeSleep && (
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600 }}>
              {s.sleeping}
            </div>
            <div className="tabular-nums" style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', letterSpacing: '0.01em' }}>
              {fmtElapsed()}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{
          flex: 1,
          background: 'var(--accent-soft)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '14px 18px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 4 }}>
            {s.totalToday}
          </div>
          <div className="tabular-nums" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {totalH}{s.hours} {totalM}{s.minutes}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowManual(!showManual)}
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: '8px 14px',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          fontWeight: 500,
          fontFamily: 'var(--font-sans)',
          cursor: 'pointer',
          marginBottom: 12,
        }}
      >
        {s.manualEntry}
      </button>

      {showManual && (
        <form onSubmit={handleManual} style={{
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: '1rem',
          border: '1px solid var(--border)',
          marginBottom: 16,
        }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label style={labelStyle}>{s.startTime}</label>
              <input type="datetime-local" value={manualStart} onChange={e => setManualStart(e.target.value)} required className="tabular-nums" style={inputStyle} />
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label style={labelStyle}>{s.endTime}</label>
              <input type="datetime-local" value={manualEnd} onChange={e => setManualEnd(e.target.value)} required className="tabular-nums" style={inputStyle} />
            </div>
          </div>
          <button type="submit" className="lulla-btn-primary" style={logBtn}>{tr.log}</button>
        </form>
      )}

      <h4 style={{ ...labelStyle, marginTop: 20, marginBottom: 10 }}>{tr.entries}</h4>
      {entries.filter(e => e.endTime).length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tr.noEntries}</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {entries.filter(e => e.endTime).map(e => {
            const start = new Date(e.startTime);
            const end = new Date(e.endTime);
            const locale = lang === 'is' ? 'is-IS' : lang === 'pl' ? 'pl-PL' : 'en-GB';
            const time = `${start.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })} – ${end.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}`;
            const date = start.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
            const h = Math.floor((e.durationMin || 0) / 60);
            const m = (e.durationMin || 0) % 60;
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
                <Moon size={14} color="var(--accent-primary)" />
                <div style={{ flex: 1 }}>
                  <span className="tabular-nums" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{date}</span>
                  <span className="tabular-nums" style={{ marginLeft: 8, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{time}</span>
                  <span className="tabular-nums" style={{ marginLeft: 8, fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                    {h > 0 ? `${h}${s.hours} ` : ''}{m}{s.minutes}
                  </span>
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

const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-primary)', color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'var(--font-sans)' };
const logBtn = { width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' };
const deleteBtn = { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: 4 };
const errorBannerStyle = { marginBottom: 14, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--warm-soft)', border: '1px solid var(--border)', color: 'var(--warm-accent)', fontSize: '0.85rem' };
