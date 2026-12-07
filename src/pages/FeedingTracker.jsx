import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useActiveBaby, useSubcollection } from '../data/useTrackerData';

const TYPES = [
  { key: 'breast-left', icon: '🤱', side: 'L' },
  { key: 'breast-right', icon: '🤱', side: 'R' },
  { key: 'bottle', icon: '🍼' },
  { key: 'solids', icon: '🥄' },
];

const TYPE_LABELS = {
  'breast-left': 'breastLeft',
  'breast-right': 'breastRight',
  bottle: 'bottle',
  solids: 'solids',
};

export default function FeedingTracker() {
  const { t, lang } = useI18n();
  const tr = t.tracker;
  const f = tr.feeding;
  const { activeBabyId } = useActiveBaby();
  const { entries, error, add, remove } = useSubcollection(activeBabyId, 'feedings');

  const [type, setType] = useState('breast-left');
  const [duration, setDuration] = useState(15);
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);

  const handleLog = async () => {
    setBusy(true);
    try {
      await add({
        time: new Date().toISOString(),
        type,
        durationMin: duration,
        ...(type === 'bottle' && amount ? { amountMl: Number(amount) } : {}),
        ...(notes ? { notes } : {}),
      });
      setNotes('');
      setAmount('');
    } finally {
      setBusy(false);
    }
  };

  const todayCount = entries.filter(e => {
    const d = new Date(e.time);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      <h3 style={headingStyle}>{f.title}</h3>

      {error && (
        <div style={errorBannerStyle}>{error.message || t.auth?.error}</div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 16 }}>
        {TYPES.map(tp => {
          const selected = type === tp.key;
          return (
            <button
              key={tp.key}
              type="button"
              onClick={() => setType(tp.key)}
              aria-pressed={selected}
              style={{
                padding: '14px 4px',
                borderRadius: 'var(--radius-lg)',
                border: selected ? '2px solid var(--accent-primary)' : '1px solid var(--border)',
                background: selected ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                transition: 'background-color 160ms var(--ease-out), border-color 160ms var(--ease-out)',
              }}
            >
              <span style={{ fontSize: 24 }}>{tp.icon}</span>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: selected ? 'var(--accent-primary)' : 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
              }}>
                {f[TYPE_LABELS[tp.key]]}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 120 }}>
          <label style={labelStyle}>{f.duration}</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button type="button" onClick={() => setDuration(d => Math.max(1, d - 5))} style={stepperBtn}>−</button>
            <span className="tabular-nums" style={{ minWidth: 36, textAlign: 'center', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{duration}</span>
            <button type="button" onClick={() => setDuration(d => d + 5)} style={stepperBtn}>+</button>
          </div>
        </div>
        {type === 'bottle' && (
          <div style={{ flex: 1, minWidth: 120 }}>
            <label style={labelStyle}>{f.amount}</label>
            <input
              type="number"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="ml"
              className="tabular-nums"
              style={{ ...inputStyle, width: '100%' }}
            />
          </div>
        )}
      </div>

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

      {todayCount > 0 && (
        <div style={{
          marginTop: 16,
          padding: '10px 14px',
          background: 'var(--warm-soft)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.9rem',
          color: 'var(--text-primary)',
          fontWeight: 500,
        }}>
          <strong className="tabular-nums" style={{ color: 'var(--warm-accent)', marginRight: 6 }}>{todayCount}</strong>
          {f.todayTotal}
        </div>
      )}

      <h4 style={{ ...labelStyle, marginTop: 24, marginBottom: 10 }}>{tr.entries}</h4>
      {entries.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{tr.noEntries}</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {entries.map(e => (
            <EntryRow key={e.id} entry={e} labels={f} lang={lang} onDelete={() => remove(e.id)} />
          ))}
        </div>
      )}
    </div>
  );
}

function EntryRow({ entry, labels, lang, onDelete }) {
  const d = new Date(entry.time);
  const locale = lang === 'is' ? 'is-IS' : lang === 'pl' ? 'pl-PL' : 'en-GB';
  const time = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  const date = d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });

  return (
    <div style={{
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
        <span style={{ marginLeft: 8, fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          {labels[TYPE_LABELS[entry.type]] || entry.type}
        </span>
        <span className="tabular-nums" style={{ marginLeft: 6, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{entry.durationMin} min</span>
        {entry.amountMl && (
          <span className="tabular-nums" style={{ marginLeft: 6, fontSize: '0.82rem', color: 'var(--accent-primary)', fontWeight: 600 }}>{entry.amountMl} ml</span>
        )}
      </div>
      <button type="button" onClick={onDelete} style={deleteBtn} aria-label="Delete"><Trash2 size={14} /></button>
    </div>
  );
}

const headingStyle = { fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16, fontFamily: 'var(--font-sans)' };
const labelStyle = { display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-secondary)', color: 'var(--text-primary)', fontSize: '0.92rem', fontFamily: 'var(--font-sans)' };
const stepperBtn = { width: 38, height: 38, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-secondary)', fontSize: '1.1rem', cursor: 'pointer', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' };
const logBtn = { width: '100%', padding: '13px 16px', borderRadius: 'var(--radius-md)', fontSize: '0.95rem' };
const deleteBtn = { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: 4 };
const errorBannerStyle = { marginBottom: 14, padding: '10px 14px', borderRadius: 'var(--radius-md)', background: 'var(--warm-soft)', border: '1px solid var(--border)', color: 'var(--warm-accent)', fontSize: '0.85rem' };
