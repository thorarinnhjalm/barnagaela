import { useState, useMemo } from 'react';
import { useI18n } from '../data/i18n';
import { useActiveBaby, useSubcollection } from '../data/useTrackerData';

const PERIODS = [
  { key: 'today', days: 0 },
  { key: '7d', days: 7 },
  { key: '30d', days: 30 },
];

export default function PatternsView() {
  const { t } = useI18n();
  const p = t.tracker.patterns;
  const { activeBabyId } = useActiveBaby();
  const { entries: feedings, error: feedErr } = useSubcollection(activeBabyId, 'feedings');
  const { entries: sleeps, error: sleepErr } = useSubcollection(activeBabyId, 'sleeps', 'startTime');
  const { entries: cryings, error: cryErr } = useSubcollection(activeBabyId, 'cryings', 'startTime');
  const { entries: growth, error: growthErr } = useSubcollection(activeBabyId, 'growth', 'date');
  const error = feedErr || sleepErr || cryErr || growthErr;

  const [period, setPeriod] = useState('7d');
  const periodLabels = { today: p.periodToday, '7d': p.period7d, '30d': p.period30d };

  const cutoff = useMemo(() => {
    if (period === 'today') {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      return d;
    }
    const days = PERIODS.find(pr => pr.key === period)?.days || 7;
    return new Date(Date.now() - days * 86400000);
  }, [period]);

  const filteredFeedings = feedings.filter(e => new Date(e.time) >= cutoff);
  const filteredSleeps = sleeps.filter(e => e.endTime && new Date(e.startTime) >= cutoff);
  const filteredCryings = cryings.filter(e => new Date(e.startTime) >= cutoff);

  const hasData = filteredFeedings.length > 0 || filteredSleeps.length > 0 || filteredCryings.length > 0 || growth.length >= 2;

  return (
    <div style={{ fontFamily: 'var(--font-sans)' }}>
      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16, fontFamily: 'var(--font-sans)' }}>
        {p.title}
      </h3>

      {error && (
        <div style={{
          marginBottom: 14,
          padding: '10px 14px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--warm-soft)',
          border: '1px solid var(--border)',
          color: 'var(--warm-accent)',
          fontSize: '0.85rem',
        }}>
          {error.message || t.auth?.error}
        </div>
      )}

      <div className="lulla-segmented" role="tablist" aria-label={p.title} style={{ marginBottom: 20 }}>
        {PERIODS.map(pr => (
          <button
            key={pr.key}
            type="button"
            role="tab"
            aria-selected={period === pr.key}
            onClick={() => setPeriod(pr.key)}
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {periodLabels[pr.key]}
          </button>
        ))}
      </div>

      {!hasData ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem 1rem',
          color: 'var(--text-secondary)',
          fontSize: '0.95rem',
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
        }}>
          {p.noData}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filteredFeedings.length > 0 && (
            <ChartCard title={p.feedingChart}>
              <BarChartSVG data={groupByDay(filteredFeedings, 'time')} color="var(--warm-accent)" />
            </ChartCard>
          )}
          {filteredSleeps.length > 0 && (
            <ChartCard title={p.sleepChart}>
              <BarChartSVG data={groupByDaySum(filteredSleeps, 'startTime', 'durationMin')} color="var(--accent-primary)" unit="min" />
            </ChartCard>
          )}
          {filteredCryings.length > 0 && (
            <ChartCard title={p.cryingChart}>
              <BarChartSVG data={groupByDaySum(filteredCryings, 'startTime', 'durationMin')} color="var(--accent-secondary)" unit="min" />
            </ChartCard>
          )}
        </div>
      )}
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div style={{
      background: 'var(--bg-secondary)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      border: '1px solid var(--border)',
    }}>
      <div style={{
        fontSize: '0.78rem',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 10,
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function groupByDay(entries, timeField) {
  const groups = {};
  entries.forEach(e => {
    const day = new Date(e[timeField]).toISOString().split('T')[0];
    groups[day] = (groups[day] || 0) + 1;
  });
  return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0])).map(([day, count]) => ({ day, value: count }));
}

function groupByDaySum(entries, timeField, sumField) {
  const groups = {};
  entries.forEach(e => {
    const day = new Date(e[timeField]).toISOString().split('T')[0];
    groups[day] = (groups[day] || 0) + (e[sumField] || 0);
  });
  return Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0])).map(([day, value]) => ({ day, value }));
}

function BarChartSVG({ data, color }) {
  if (data.length === 0) return null;
  const W = 320;
  const H = 124;
  const pad = { top: 14, right: 8, bottom: 20, left: 8 };
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const slotW = (W - pad.left - pad.right) / data.length;
  const barW = Math.max(8, Math.min(32, slotW - 6));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <line x1={pad.left} y1={H - pad.bottom} x2={W - pad.right} y2={H - pad.bottom} stroke="var(--border)" strokeWidth="1" />
      {data.map((d, i) => {
        const x = pad.left + i * slotW + (slotW - barW) / 2;
        const barH = Math.max(2, (d.value / maxVal) * (H - pad.top - pad.bottom - 8));
        const y = H - pad.bottom - barH;
        const label = d.day.slice(5);
        return (
          <g key={d.day}>
            <rect x={x} y={y} width={barW} height={barH} rx={4} fill={color} opacity={0.9} />
            <text
              x={x + barW / 2}
              y={y - 4}
              textAnchor="middle"
              fontSize="8.5"
              fill="var(--text-primary)"
              fontWeight="600"
              style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-sans)' }}
            >
              {d.value}
            </text>
            <text
              x={x + barW / 2}
              y={H - 5}
              textAnchor="middle"
              fontSize="7.5"
              fill="var(--text-secondary)"
              style={{ fontVariantNumeric: 'tabular-nums', fontFamily: 'var(--font-sans)' }}
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
