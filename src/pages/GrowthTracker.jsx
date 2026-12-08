import { useState } from 'react';
import { Trash2, TrendingUp } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useActiveBaby, useSubcollection } from '../data/useTrackerData';

export default function GrowthTracker() {
  const { t, lang } = useI18n();
  const tr = t.tracker;
  const g = tr.growth;
  const { activeBabyId } = useActiveBaby();
  const { entries, error, add, remove } = useSubcollection(activeBabyId, 'growth', 'date');

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [weight, setWeight] = useState('');
  const [length, setLength] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);

  const handleLog = async (e) => {
    e.preventDefault();
    if (!weight && !length) return;
    setBusy(true);
    try {
      await add({
        date,
        ...(weight ? { weightKg: Number(weight) } : {}),
        ...(length ? { lengthCm: Number(length) } : {}),
        ...(notes ? { notes } : {}),
      });
      setWeight('');
      setLength('');
      setNotes('');
    } finally {
      setBusy(false);
    }
  };

  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      <h3 style={headingStyle}>{g.title}</h3>

      {error && (
        <div style={errorBannerStyle}>{error.message || t.auth?.error}</div>
      )}

      <form onSubmit={handleLog}>
        <div style={{ marginBottom: 12 }}>
          <label style={labelStyle}>{g.date}</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="tabular-nums" style={inputStyle} />
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>{g.weight}</label>
            <input type="number" step="0.01" value={weight} onChange={e => setWeight(e.target.value)}
              placeholder="kg" className="tabular-nums" style={inputStyle} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>{g.length}</label>
            <input type="number" step="0.1" value={length} onChange={e => setLength(e.target.value)}
              placeholder="cm" className="tabular-nums" style={inputStyle} />
          </div>
        </div>

        <input value={notes} onChange={e => setNotes(e.target.value)} placeholder={tr.notesPlaceholder}
          style={{ ...inputStyle, width: '100%', marginBottom: 12 }} />

        <button
          type="submit"
          disabled={busy}
          className="lulla-btn-primary"
          style={{ ...logBtn, opacity: busy ? 0.6 : 1 }}
        >
          {busy ? tr.logging : tr.log}
        </button>
      </form>

      {sorted.length >= 2 && <GrowthChart entries={sorted} labels={g} />}

      <h4 style={{ ...labelStyle, marginTop: 24, marginBottom: 10 }}>{g.measurements}</h4>
      {sorted.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tr.noEntries}</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {sorted.map(e => {
            const locale = lang === 'is' ? 'is-IS' : lang === 'pl' ? 'pl-PL' : 'en-GB';
            const dateStr = new Date(e.date + 'T00:00:00').toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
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
                <TrendingUp size={14} color="var(--accent-primary)" />
                <div style={{ flex: 1 }}>
                  <span className="tabular-nums" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{dateStr}</span>
                  {e.weightKg && <span className="tabular-nums" style={{ marginLeft: 10, fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{e.weightKg} kg</span>}
                  {e.lengthCm && <span className="tabular-nums" style={{ marginLeft: 10, fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{e.lengthCm} cm</span>}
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

function GrowthChart({ entries, labels }) {
  const withWeight = entries.filter(e => e.weightKg).sort((a, b) => a.date.localeCompare(b.date));
  const withLength = entries.filter(e => e.lengthCm).sort((a, b) => a.date.localeCompare(b.date));
  if (withWeight.length < 2 && withLength.length < 2) return null;

  const W = 320;
  const H = 140;
  const pad = { top: 12, right: 12, bottom: 20, left: 16 };

  const makeLine = (data, key, color) => {
    const vals = data.map(d => d[key]);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const range = max - min || 1;
    const points = data.map((d, i) => {
      const x = pad.left + (i / Math.max(data.length - 1, 1)) * (W - pad.left - pad.right);
      const y = pad.top + (1 - (d[key] - min) / range) * (H - pad.top - pad.bottom);
      return `${x},${y}`;
    });
    return (
      <g key={key}>
        <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => {
          const x = pad.left + (i / Math.max(data.length - 1, 1)) * (W - pad.left - pad.right);
          const y = pad.top + (1 - (d[key] - min) / range) * (H - pad.top - pad.bottom);
          return <circle key={i} cx={x} cy={y} r="3.5" fill={color} stroke="var(--bg-secondary)" strokeWidth="1.5" />;
        })}
      </g>
    );
  };

  return (
    <div style={{
      marginTop: 20,
      background: 'var(--bg-secondary)',
      borderRadius: 'var(--radius-lg)',
      padding: '14px',
      border: '1px solid var(--border)',
    }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
        <line x1={pad.left} y1={pad.top} x2={W - pad.right} y2={pad.top} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
        <line x1={pad.left} y1={(pad.top + H - pad.bottom) / 2} x2={W - pad.right} y2={(pad.top + H - pad.bottom) / 2} stroke="var(--border)" strokeDasharray="3 3" strokeWidth="1" />
        <line x1={pad.left} y1={H - pad.bottom} x2={W - pad.right} y2={H - pad.bottom} stroke="var(--border)" strokeWidth="1" />
        {withWeight.length >= 2 && makeLine(withWeight, 'weightKg', 'var(--warm-accent)')}
        {withLength.length >= 2 && makeLine(withLength, 'lengthCm', 'var(--accent-primary)')}
      </svg>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
        {withWeight.length >= 2 && <span style={{ fontSize: '0.78rem', color: 'var(--warm-accent)', fontWeight: 600 }}>● {labels.weight}</span>}
        {withLength.length >= 2 && <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>● {labels.length}</span>}
      </div>
    </div>
  );
}

const headingStyle = { fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16, fontFamily: 'var(--font-sans)' };
const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'var(--font-sans)' };
const logBtn = { width: '100%', padding: '13px 16px', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' };
const deleteBtn = { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: 4 };
const errorBannerStyle = { marginBottom: 14, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--warm-soft)', border: '1px solid var(--border)', color: 'var(--warm-accent)', fontSize: '0.85rem' };
