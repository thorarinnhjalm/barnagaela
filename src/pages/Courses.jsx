import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { HATS, COURSES_DATA } from '../data/courses';
import { useI18n } from '../data/i18n';
import { useTheme } from '../data/ThemeContext';

const PROGRESS_KEY = 'lulla_debono_progress_v1';
const NOTES_KEY = 'lulla_debono_plans_v1';
const PREFERRED_HAT_KEY = 'lulla_debono_preferred_hat_v1';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function Courses() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { lang } = useI18n();
  const { isDark } = useTheme();
  const content = COURSES_DATA[lang] || COURSES_DATA.is;

  const [progress, setProgress] = useState(() => loadJSON(PROGRESS_KEY, {}));
  const [plans, setPlans] = useState(() => loadJSON(NOTES_KEY, {}));
  const [preferredHat, setPreferredHat] = useState(() => {
    const saved = localStorage.getItem(PREFERRED_HAT_KEY);
    return HATS.some((h) => h.id === saved) ? saved : 'white';
  });
  const [activeHatId, setActiveHatId] = useState(preferredHat);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem(PREFERRED_HAT_KEY, preferredHat);
  }, [preferredHat]);

  useEffect(() => {
    setActiveHatId(preferredHat);
  }, [courseId, preferredHat]);

  const activeCourse = courseId
    ? content.courses.find((c) => c.id === courseId)
    : null;

  if (courseId && !activeCourse) {
    return (
      <div className="fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
        <Link to="/app/namskeid" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 'var(--text-sm)', fontWeight: 500 }}>
          <ArrowLeft size={16} /> {content.backToList}
        </Link>
      </div>
    );
  }

  function toggleHatDone(cId, hatId) {
    setProgress((prev) => {
      const current = new Set(prev[cId] || []);
      if (current.has(hatId)) current.delete(hatId);
      else current.add(hatId);
      return { ...prev, [cId]: Array.from(current) };
    });
  }

  function markHatDoneAndAdvance(cId, hatId) {
    setProgress((prev) => {
      const current = new Set(prev[cId] || []);
      current.add(hatId);
      return { ...prev, [cId]: Array.from(current) };
    });
    const idx = HATS.findIndex((h) => h.id === hatId);
    if (idx >= 0 && idx < HATS.length - 1) {
      setActiveHatId(HATS[idx + 1].id);
    }
  }

  // --- COURSE INDEX VIEW ---
  if (!activeCourse) {
    return (
      <div className="fade-in" style={{ maxWidth: '820px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
        <style>{`
          .course-list-row {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 1rem 2rem;
            align-items: center;
            padding: 1.65rem 0;
            border-bottom: 1px solid var(--border);
            text-decoration: none;
            color: var(--text-primary);
            transition: padding-left 160ms var(--ease-out);
          }
          .course-list-row:hover {
            padding-left: 0.5rem;
          }
        `}</style>

        <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', marginBottom: '0.85rem' }}>
          {content.pageTitle}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '60ch', marginBottom: '2.25rem' }}>
          {content.pageIntro}
        </p>

        {/* Explanation of why courses use de Bono's Six Hats + selectable starting hat */}
        <section style={{
          padding: 'clamp(1.25rem, 3vw, 1.75rem)',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          marginBottom: '2.5rem',
        }}>
          <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.5rem' }}>
            {content.whyTitle}
          </h2>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '64ch', marginBottom: '1.25rem', lineHeight: 1.65 }}>
            {content.whyBody}
          </p>

          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
            {content.preferredHatLabel}
          </div>

          <div
            role="radiogroup"
            aria-label={content.preferredHatLabel}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '0.55rem',
            }}
          >
            {HATS.map((hat) => {
              const meta = content.hatMeta[hat.id];
              const dotColor = isDark ? hat.dotDark : hat.dotLight;
              const isPreferred = preferredHat === hat.id;
              return (
                <button
                  key={hat.id}
                  type="button"
                  role="radio"
                  aria-checked={isPreferred}
                  onClick={() => setPreferredHat(hat.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.6rem 0.85rem',
                    borderRadius: '10px',
                    border: `1px solid ${isPreferred ? 'var(--accent-primary)' : 'var(--border)'}`,
                    background: isPreferred ? 'var(--accent-soft)' : 'var(--bg-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'border-color 150ms var(--ease-out), background-color 150ms var(--ease-out)',
                  }}
                >
                  <span style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: dotColor, flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', fontWeight: 600 }}>
                    {meta.name}
                  </span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                    {meta.role}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div style={{ borderTop: '1px solid var(--border)' }}>
          {content.courses.map((course) => {
            const doneList = progress[course.id] || [];
            const doneCount = doneList.length;
            return (
              <Link key={course.id} to={`/app/namskeid/${course.id}`} className="course-list-row">
                <div>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: '0.3rem' }} className="tabular-nums">
                    {course.ageRange} · {course.duration} · {doneCount}/6 {content.hatsCompleted}
                  </div>
                  <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.45rem' }}>
                    {course.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '58ch', marginBottom: '0.9rem' }}>
                    {course.summary}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }} aria-hidden="true">
                    {HATS.map((hat) => {
                      const isDone = doneList.includes(hat.id);
                      const dotColor = isDark ? hat.dotDark : hat.dotLight;
                      return (
                        <span
                          key={hat.id}
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            background: isDone ? dotColor : 'transparent',
                            border: `1.5px solid ${isDone ? dotColor : 'var(--border)'}`,
                            transition: 'background-color 160ms var(--ease-out)',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
                <ArrowRight size={20} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  // --- SINGLE COURSE LESSON VIEW ---
  const doneList = progress[activeCourse.id] || [];
  const activeIndex = HATS.findIndex((h) => h.id === activeHatId);
  const activeHatObj = HATS[activeIndex] || HATS[0];
  const activeMeta = content.hatMeta[activeHatObj.id];
  const activeHatContent = activeCourse.hats[activeHatObj.id];
  const isCurrentDone = doneList.includes(activeHatObj.id);
  const activeDotColor = isDark ? activeHatObj.dotDark : activeHatObj.dotLight;

  return (
    <div className="fade-in" style={{ maxWidth: '780px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
      <style>{`
        .hat-tablist {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          background: var(--bg-subtle);
          padding: 6px;
          border-radius: 14px;
          border: 1px solid var(--border);
          margin-bottom: 2rem;
        }
        .hat-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.85rem;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-size: var(--text-sm);
          font-weight: 500;
          cursor: pointer;
          transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out);
        }
        .hat-tab[aria-selected="true"] {
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-weight: 600;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        }
      `}</style>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <button
          type="button"
          onClick={() => navigate('/app/namskeid')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} /> {content.backToList}
        </button>

        <span className="tabular-nums" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontWeight: 500 }}>
          {doneList.length}/6 {content.hatsCompleted}
        </span>
      </div>

      <h1 style={{ fontSize: 'clamp(1.85rem, 4.2vw, 2.5rem)', marginBottom: '1.5rem' }}>
        {activeCourse.title}
      </h1>

      {/* 6 Thinking Hats Switcher */}
      <div className="hat-tablist" role="tablist" aria-label={activeCourse.title}>
        {HATS.map((hat) => {
          const meta = content.hatMeta[hat.id];
          const selected = hat.id === activeHatObj.id;
          const completed = doneList.includes(hat.id);
          const dotColor = isDark ? hat.dotDark : hat.dotLight;
          return (
            <button
              key={hat.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className="hat-tab"
              onClick={() => setActiveHatId(hat.id)}
            >
              <span style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: dotColor,
                flexShrink: 0,
              }} />
              <span>{meta.name}</span>
              {completed && <Check size={14} color="var(--accent-primary)" />}
            </button>
          );
        })}
      </div>

      {/* Active Hat Content Panel */}
      <article
        role="tabpanel"
        style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: activeDotColor, flexShrink: 0 }} />
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {activeMeta.name} · {activeMeta.role}
          </span>
        </div>

        <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '1rem' }}>
          {activeHatContent.heading}
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '62ch', marginBottom: '1.75rem' }}>
          {activeHatContent.body}
        </p>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginBottom: '1.75rem' }}>
          <h3 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.75rem' }}>
            {content.keyPointsTitle}
          </h3>
          <ul style={{
            paddingLeft: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
            color: 'var(--text-primary)',
            fontSize: 'var(--text-body)',
            maxWidth: '60ch',
          }}>
            {activeHatContent.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        {/* Reflection Box */}
        <div style={{
          padding: '1.15rem 1.35rem',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-subtle)',
          borderLeft: `3px solid ${activeDotColor}`,
        }}>
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            {content.reflectionTitle}
          </div>
          <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: '58ch' }}>
            {activeHatContent.reflection}
          </p>
        </div>

        {/* Personal Action Plan input on Blue Hat */}
        {activeHatObj.id === 'blue' && (
          <div style={{ marginTop: '1.5rem' }}>
            <label
              htmlFor="lulla-blue-plan"
              style={{ display: 'block', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}
            >
              {content.bluePlanTitle}
            </label>
            <textarea
              id="lulla-blue-plan"
              rows={3}
              value={plans[activeCourse.id] || ''}
              onChange={(e) => setPlans((prev) => ({ ...prev, [activeCourse.id]: e.target.value }))}
              placeholder={content.bluePlanPlaceholder}
              style={{
                width: '100%',
                padding: '0.8rem 1rem',
                borderRadius: '12px',
                border: '1px solid var(--border)',
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-body)',
                lineHeight: 1.55,
                resize: 'vertical',
              }}
            />
            {plans[activeCourse.id] && (
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                {content.bluePlanSaved}
              </div>
            )}
          </div>
        )}
      </article>

      {/* Bottom Hat Actions */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.85rem',
      }}>
        <button
          type="button"
          onClick={() => toggleHatDone(activeCourse.id, activeHatObj.id)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.6rem 1.05rem',
            borderRadius: '999px',
            border: '1px solid var(--border)',
            background: isCurrentDone ? 'var(--accent-soft)' : 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <Check size={16} color="var(--accent-primary)" />
          {isCurrentDone ? content.markedDone : content.markDone}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {activeIndex > 0 && (
            <button
              type="button"
              onClick={() => setActiveHatId(HATS[activeIndex - 1].id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.6rem 1rem',
                borderRadius: '999px',
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={15} /> {content.prevHat}
            </button>
          )}

          {activeIndex < HATS.length - 1 && (
            <button
              type="button"
              onClick={() => markHatDoneAndAdvance(activeCourse.id, activeHatObj.id)}
              className="lulla-btn-primary"
              style={{ padding: '0.62rem 1.25rem', fontSize: 'var(--text-sm)' }}
            >
              {content.nextHat} <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
