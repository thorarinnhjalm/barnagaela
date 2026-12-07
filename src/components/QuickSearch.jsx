import { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen, GraduationCap, CalendarCheck } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { COURSES_DATA } from '../data/courses';

const TOPIC_ROUTES = [
  { key: 'gratur', to: '/app/gratur' },
  { key: 'svefn', to: '/app/svefn' },
  { key: 'faeding', to: '/app/faeding' },
  { key: 'veikindi', to: '/app/veikindi' },
  { key: 'oryggi', to: '/app/oryggi' },
];

const UI_COPY = {
  is: {
    placeholder: 'Leita í ráðum, námskeiðum og skoðunum…',
    ariaLabel: 'Leita í Lúllu',
    clearLabel: 'Hreinsa leit',
    empty: 'Ekkert fannst fyrir',
    courseBadge: 'Námskeið',
    checkupsBadge: 'Skoðanir',
    checkupsTitle: 'Skoðanir og bólusetningar (0–18 mán)',
    checkupsSnippet: 'Yfirlit yfir ung- og smábarnavernd, heimavitjanir og bólusetningar á Íslandi.',
    checkupsKeywords: [
      'skoðanir', 'skoðun', 'bólusetningar', 'bólusetning', 'ungbarnavernd', 'heilsugæsla',
      'heilsuvera', 'heimavitjun', 'heimavitjanir', 'rótaveira', 'pneumókokkar', 'mmr',
      'kíghósti', '6 vikna', '9 vikna', '3 mánaða', '5 mánaða', '6 mánaða', '8 mánaða',
      '10 mánaða', '12 mánaða', '18 mánaða', 'eins árs', 'átján mánaða', 'þroskamat',
    ],
  },
  en: {
    placeholder: 'Search guides, courses, and checkups…',
    ariaLabel: 'Search Lúlla',
    clearLabel: 'Clear search',
    empty: 'No matches found for',
    courseBadge: 'Course',
    checkupsBadge: 'Checkups',
    checkupsTitle: 'Checkups & vaccines (0–18 mo)',
    checkupsSnippet: 'Routine infant health clinic visits and standard Icelandic vaccination schedule.',
    checkupsKeywords: [
      'checkups', 'checkup', 'vaccines', 'vaccine', 'vaccination', 'immunization', 'clinic',
      'heilsuvera', 'home visit', 'rotavirus', 'pneumococcal', 'mmr', 'dtap', '6 weeks',
      '9 weeks', '3 months', '5 months', '6 months', '8 months', '10 months', '12 months',
      '18 months', 'one-year', 'developmental', 'health clinic',
    ],
  },
  pl: {
    placeholder: 'Szukaj porad, kursów i bilansów…',
    ariaLabel: 'Szukaj w Lúlla',
    clearLabel: 'Wyczyść wyszukiwanie',
    empty: 'Brak wyników dla',
    courseBadge: 'Kurs',
    checkupsBadge: 'Bilanse',
    checkupsTitle: 'Bilanse i szczepienia (0–18 mies.)',
    checkupsSnippet: 'Przegląd rutynowych wizyt w przychodni i kalendarza szczepień na Islandii.',
    checkupsKeywords: [
      'bilanse', 'bilans', 'szczepienia', 'szczepienie', 'przychodnia', 'heilsuvera',
      'wizyty domowe', 'pielęgniarka', 'rotawirus', 'rotawirusom', 'pneumokoki', 'mmr',
      '6 tygodni', '9 tygodni', '3 miesiące', '5 miesięcy', '6 miesięcy', '8 miesięcy',
      '10 miesięcy', '12 miesięcy', '18 miesięcy', 'rocznego', 'rozwój',
    ],
  },
};

function normalizeText(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/ð/g, 'd')
    .replace(/þ/g, 'th')
    .replace(/æ/g, 'ae')
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function QuickSearch({ maxResults = 8 }) {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const copy = UI_COPY[lang] || UI_COPY.is;

  const index = useMemo(() => {
    const items = [];

    // 1. Topic tips & topic overviews
    for (const { key, to } of TOPIC_ROUTES) {
      const topic = t.topics?.[key];
      if (!topic) continue;

      items.push({
        id: `topic-${key}`,
        kind: 'topic',
        badge: topic.label,
        title: topic.label,
        snippet: topic.description || topic.intro || '',
        to,
        searchTitle: normalizeText(topic.label),
        searchBody: normalizeText(`${topic.description || ''} ${topic.intro || ''}`),
      });

      if (Array.isArray(topic.tips)) {
        for (const tip of topic.tips) {
          items.push({
            id: `tip-${key}-${tip.id}`,
            kind: 'topic',
            badge: topic.label,
            title: tip.title,
            snippet: tip.body,
            to,
            searchTitle: normalizeText(tip.title),
            searchBody: normalizeText(`${topic.label} ${tip.body}`),
          });
        }
      }
    }

    // 2. de Bono 6-hat courses
    const coursePack = COURSES_DATA[lang] || COURSES_DATA.is;
    if (coursePack?.courses) {
      for (const course of coursePack.courses) {
        const hatHeadings = Object.values(course.hats || {})
          .map((h) => h.heading)
          .join(' ');
        const hatPoints = Object.values(course.hats || {})
          .flatMap((h) => h.points || [])
          .join(' ');

        items.push({
          id: `course-${course.id}`,
          kind: 'course',
          badge: copy.courseBadge,
          title: course.title,
          snippet: course.summary,
          to: `/app/namskeid/${course.id}`,
          searchTitle: normalizeText(course.title),
          searchBody: normalizeText(`${course.summary} ${hatHeadings} ${hatPoints}`),
        });
      }
    }

    // 3. Checkups & vaccines
    items.push({
      id: 'checkups-main',
      kind: 'checkups',
      badge: copy.checkupsBadge,
      title: copy.checkupsTitle,
      snippet: copy.checkupsSnippet,
      to: '/app/skodanir',
      searchTitle: normalizeText(copy.checkupsTitle),
      searchBody: normalizeText(`${copy.checkupsSnippet} ${copy.checkupsKeywords.join(' ')}`),
    });

    return items;
  }, [t, lang, copy]);

  const results = useMemo(() => {
    const trimmed = normalizeText(query.trim());
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return [];

    const scored = [];
    for (const item of index) {
      const combined = `${item.searchTitle} ${item.searchBody}`;
      const allMatch = tokens.every((tok) => combined.includes(tok));
      if (!allMatch) continue;

      let score = 0;
      if (item.searchTitle.includes(trimmed)) score += 10;
      for (const tok of tokens) {
        if (item.searchTitle.includes(tok)) score += 4;
        else if (item.searchBody.includes(tok)) score += 1;
      }
      if (item.kind === 'course') score += 1;

      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, maxResults).map((s) => s.item);
  }, [query, index, maxResults]);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function handleSelect(item) {
    setQuery('');
    setOpen(false);
    setActiveIndex(-1);
    navigate(item.to);
  }

  function handleKeyDown(e) {
    if (!open || !query.trim()) return;
    if (e.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
      inputRef.current?.blur();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev <= 0 ? results.length - 1 : prev - 1) : -1));
    } else if (e.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  }

  const showDropdown = open && query.trim().length > 0;

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '0.7rem 0.95rem',
          transition: 'border-color 160ms var(--ease-out)',
        }}
      >
        <Search size={17} color="var(--text-secondary)" style={{ flexShrink: 0 }} aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={copy.placeholder}
          aria-label={copy.ariaLabel}
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            color: 'var(--text-primary)',
            fontSize: 'var(--text-body)',
            lineHeight: 1.4,
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
              inputRef.current?.focus();
            }}
            aria-label={copy.clearLabel}
            style={{
              border: 'none',
              background: 'var(--bg-subtle)',
              color: 'var(--text-secondary)',
              width: 24,
              height: 24,
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 40,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: '0 10px 28px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            maxHeight: '400px',
            overflowY: 'auto',
          }}
        >
          {results.length > 0 ? (
            results.map((item, idx) => {
              const isActive = idx === activeIndex;
              const Icon =
                item.kind === 'course'
                  ? GraduationCap
                  : item.kind === 'checkups'
                  ? CalendarCheck
                  : BookOpen;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    border: 'none',
                    borderBottom: idx < results.length - 1 ? '1px solid var(--border)' : 'none',
                    background: isActive ? 'var(--bg-subtle)' : 'transparent',
                    padding: '0.85rem 1rem',
                    cursor: 'pointer',
                    display: 'grid',
                    gridTemplateColumns: 'auto minmax(0, 1fr) auto',
                    gap: '0.75rem',
                    alignItems: 'center',
                    transition: 'background-color 120ms var(--ease-out)',
                  }}
                >
                  <Icon size={16} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.15rem' }}>
                      <span style={{ fontSize: 'var(--text-body)', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                          background: 'var(--accent-soft)',
                          padding: '0.1rem 0.45rem',
                          borderRadius: '999px',
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    {item.snippet && (
                      <p
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--text-secondary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          margin: 0,
                        }}
                      >
                        {item.snippet}
                      </p>
                    )}
                  </div>
                  <ArrowRight size={15} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
                </button>
              );
            })
          ) : (
            <div style={{ padding: '1.1rem 1rem', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {copy.empty} „{query.trim()}“.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
