import { useState, useEffect, useRef } from 'react';
import { useI18n } from '../data/i18n';

export default function BreathingButton({ size = 220, compact = false, onDone }) {
  const { t } = useI18n();
  const b = t.breathing;

  const PHASES = [
    { name: b.breatheIn, ms: 4000, scale: 1.0 },
    { name: b.hold,      ms: 4000, scale: 1.0 },
    { name: b.breatheOut, ms: 6000, scale: 0.48 },
    { name: b.hold,      ms: 2000, scale: 0.48 },
  ];

  const [holding, setHolding] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!holding) return;
    const phase = PHASES[phaseIdx];
    timerRef.current = setTimeout(() => {
      setPhaseIdx(p => {
        const next = (p + 1) % PHASES.length;
        if (next === 0) setCycles(c => c + 1);
        return next;
      });
    }, phase.ms);
    return () => clearTimeout(timerRef.current);
  }, [holding, phaseIdx]);

  const start = (e) => {
    e?.preventDefault?.();
    setHolding(true);
    setPhaseIdx(0);
  };
  const stop = () => {
    clearTimeout(timerRef.current);
    setHolding(false);
    setPhaseIdx(0);
    if (cycles > 0 && onDone) onDone(cycles);
  };

  const phase = PHASES[phaseIdx];
  const targetScale = holding ? phase.scale : 0.72;
  const transitionMs = holding ? phase.ms : 500;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: compact ? 14 : 20, userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'none' }}>
      <div style={{ position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1.5px dashed var(--border)' }} />
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
          transform: `scale(${targetScale * 1.15})`,
          transition: `transform ${transitionMs}ms cubic-bezier(.42,0,.58,1)`,
          opacity: holding ? 0.95 : 0.6,
        }} />
        <button
          type="button"
          onMouseDown={start} onMouseUp={stop} onMouseLeave={stop}
          onTouchStart={start} onTouchEnd={stop} onTouchCancel={stop}
          aria-label={b.ariaLabel}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: 'none',
            background: holding ? 'var(--accent-primary)' : 'var(--accent-primary-hover)',
            transform: `scale(${targetScale})`,
            transition: `transform ${transitionMs}ms cubic-bezier(.42,0,.58,1), background-color 400ms var(--ease-out)`,
            cursor: 'pointer',
            color: 'var(--btn-text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: 0,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: compact ? '0.95rem' : '1.1rem', lineHeight: 1.2, padding: '0 18px' }}>
            {holding ? phase.name : b.holdButton}
          </span>
        </button>
      </div>

      <div style={{ textAlign: 'center', minHeight: compact ? 36 : 46 }}>
        {holding ? (
          <div className="tabular-nums" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {cycles === 0 ? b.followCircle : `${cycles} ${cycles === 1 ? b.cyclesSingular : b.cyclesPlural}`}
          </div>
        ) : (
          <>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 600 }}>{b.holdInstruction}</div>
            <div className="tabular-nums" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 2 }}>{b.timing}</div>
          </>
        )}
      </div>
    </div>
  );
}
