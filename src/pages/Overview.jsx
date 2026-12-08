import { Link } from 'react-router-dom';
import { ArrowRight, Moon, Wind, BookMarked, Heart, Activity, Phone, GraduationCap, CalendarCheck, Volume2, Compass } from 'lucide-react';
import { useI18n } from '../data/i18n';
import { useAuth } from '../data/AuthContext';
import { useTheme } from '../data/ThemeContext';
import { useBabyAge, AGE_KEYS } from '../data/BabyAgeContext';
import QuickSearch from '../components/QuickSearch';

function getTimeSlot() {
  const h = new Date().getHours();
  if (h >= 6 && h < 11) return 'morning';
  if (h >= 11 && h < 18) return 'day';
  if (h >= 18 && h < 22) return 'evening';
  return 'night';
}

const NEXT_CHECKUP_BY_AGE = {
  is: {
    '0-3':   { title: 'Næst á dagskrá (0–3 mán)', body: 'Heimavitjanir 1–6 vikna, 6 vikna skoðun (1. rótaveira) og 3 mánaða skoðun + fyrstu stungubólusetningar.' },
    '3-6':   { title: 'Næst á dagskrá (3–6 mán)', body: '5 mánaða skoðun og bólusetningar, og 6 mánaða læknisskoðun með undirbúningi fyrir fasta fæðu.' },
    '6-12':  { title: 'Næst á dagskrá (6–12 mán)', body: '8 og 10 mánaða skoðanir (hreyfiþroski, föst fæða, fyrstu tennur) og 12 mánaða skoðun + bólusetningar.' },
    '12-24': { title: 'Næst á dagskrá (12–24 mán)', body: '18 mánaða skoðun hjá hjúkrunarfræðingi og lækni ásamt MMR-bólusetningu.' },
    label: 'Aldur barns (síar allt efnið)',
    seeSchedule: 'Sjá allar skoðanir',
  },
  en: {
    '0-3':   { title: 'Coming up (0–3 mo)', body: '1–6 week home visits, 6-week checkup (1st rotavirus), and 3-month checkup + first routine vaccinations.' },
    '3-6':   { title: 'Coming up (3–6 mo)', body: '5-month checkup and vaccines, plus 6-month doctor checkup and preparing for solid foods.' },
    '6-12':  { title: 'Coming up (6–12 mo)', body: '8- and 10-month checkups (mobility, solids, first teeth) and 12-month checkup + vaccines.' },
    '12-24': { title: 'Coming up (12–24 mo)', body: '18-month nurse and doctor checkup along with the MMR vaccination.' },
    label: 'Baby’s age (filters all guides)',
    seeSchedule: 'See full schedule',
  },
  pl: {
    '0-3':   { title: 'Nadchodzące wizyty (0–3 mies.)', body: 'Wizyty domowe 1–6 tyg., bilans 6 tyg. (1. rotawirus) i 3 mies. + pierwsze szczepienia.' },
    '3-6':   { title: 'Nadchodzące wizyty (3–6 mies.)', body: 'Bilans 5 mies. ze szczepieniami oraz wizyta lekarska w 6 mies. i przygotowanie do diety stałej.' },
    '6-12':  { title: 'Nadchodzące wizyty (6–12 mies.)', body: 'Bilanse w 8 i 10 mies. (rozwój ruchowy, pierwsze ząbki) oraz bilans roczny ze szczepieniami.' },
    '12-24': { title: 'Nadchodzące wizyty (12–24 mies.)', body: 'Bilans 18 miesięcy u pielęgniarki i lekarza wraz ze szczepieniem MMR.' },
    label: 'Wiek dziecka (filtruje wszystkie poradniki)',
    seeSchedule: 'Zobacz pełny harmonogram',
  },
};

export default function Overview() {
  const { t, lang } = useI18n();
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { age, setAge } = useBabyAge();
  const ov = t.overview;
  const ageCopy = NEXT_CHECKUP_BY_AGE[lang] || NEXT_CHECKUP_BY_AGE.is;
  const slot = getTimeSlot();
  const isEveningOrNight = slot === 'evening' || slot === 'night';

  const guides = [
    { to: '/app/gratur',   label: t.sidebar.crying,  desc: t.landing.pillarCrying },
    { to: '/app/svefn',    label: t.sidebar.sleep,   desc: t.landing.pillarSleep },
    { to: '/app/faeding',  label: t.sidebar.feeding, desc: t.landing.pillarFeeding },
    { to: '/app/veikindi', label: t.sidebar.illness, desc: t.topics.veikindi.description },
    { to: '/app/oryggi',   label: t.sidebar.safety,  desc: t.topics.oryggi.description },
  ];

  const tools = [
    { to: '/app/hljod',    icon: <Volume2 size={18} />,       label: t.sidebar.sounds },
    { to: '/app/namskeid', icon: <GraduationCap size={18} />, label: t.sidebar.courses },
    { to: '/app/skodanir', icon: <CalendarCheck size={18} />, label: t.sidebar.checkups },
    { to: '/app/island',   icon: <Compass size={18} />,       label: t.sidebar.iceland },
    { to: '/app/anda',     icon: <Wind size={18} />,          label: t.sidebar.breathing },
    { to: '/app/dagbok',   icon: <BookMarked size={18} />,    label: t.sidebar.diary },
    { to: '/app/sjalfsum', icon: <Heart size={18} />,         label: t.sidebar.selfCare },
    { to: '/app/maelar/faeding', icon: <Activity size={18} />, label: t.tracker.title },
  ];

  const greetingName = user?.displayName ? `, ${user.displayName.split(' ')[0]}` : '';
  const upcomingCard = age !== 'all' ? ageCopy[age] : null;

  return (
    <div className="fade-in" style={{ padding: 'clamp(1.75rem, 4vw, 3rem) clamp(1.25rem, 3vw, 2.25rem)', maxWidth: '880px', margin: '0 auto' }}>
      <style>{`
        .ov-guide-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          padding: 1.2rem 0;
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          color: var(--text-primary);
          transition: padding-left 160ms var(--ease-out);
        }
        .ov-guide-row:hover {
          padding-left: 0.45rem;
        }
        .ov-tool-link {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.9rem 1.05rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          text-decoration: none;
          color: var(--text-primary);
          font-size: var(--text-sm);
          font-weight: 600;
          transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);
        }
        .ov-tool-link:hover {
          border-color: var(--accent-primary);
          background: var(--bg-subtle);
        }
      `}</style>

      {/* Immediate Workspace Header */}
      <header style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', marginBottom: '0.4rem' }}>
          {`${ov.greetings[slot]}${greetingName}.`}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)' }}>
          {ov.subtitle}
        </p>
      </header>

      {/* Instant QuickSearch */}
      <div style={{ marginBottom: '1.5rem' }}>
        <QuickSearch />
      </div>

      {/* Global Baby Age Selector */}
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          {ageCopy.label}
        </div>
        <div className="lulla-segmented" role="tablist" aria-label={ageCopy.label}>
          {AGE_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={age === key}
              onClick={() => setAge(key)}
            >
              {t.topics.ageLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {/* Age-matched Upcoming Checkup highlight */}
      {upcomingCard && (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem',
          padding: '1.1rem 1.35rem',
          marginBottom: '1.75rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--accent-soft)',
          border: '1px solid var(--border)',
        }}>
          <div style={{ maxWidth: '52ch' }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
              {upcomingCard.title}
            </div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {upcomingCard.body}
            </div>
          </div>
          <Link
            to="/app/skodanir"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              color: 'var(--accent-primary)',
              fontWeight: 600,
              fontSize: 'var(--text-sm)',
              textDecoration: 'underline',
              whiteSpace: 'nowrap',
            }}
          >
            {ageCopy.seeSchedule} <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {/* One-tap Night Mode prompt when still in light mode */}
      {!isDark && (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          padding: '1.1rem 1.35rem',
          marginBottom: '2.25rem',
          borderRadius: 'var(--radius-lg)',
          background: isEveningOrNight ? 'var(--accent-soft)' : 'var(--bg-secondary)',
          border: '1px solid var(--border)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', maxWidth: '46ch' }}>
            <Moon size={20} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                {ov.nightPromptTitle}
              </div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                {ov.nightPromptBody}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              background: 'var(--accent-primary)',
              color: 'var(--btn-text)',
              border: 'none',
              borderRadius: '999px',
              padding: '0.55rem 1.1rem',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {ov.nightPromptBtn}
          </button>
        </div>
      )}

      {/* Quick Tools */}
      <section style={{ marginBottom: '2.75rem' }}>
        <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '1rem' }}>
          {ov.quickToolsTitle}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.75rem' }}>
          {tools.map(({ to, icon, label }) => (
            <Link key={to} to={to} className="ov-tool-link">
              <span style={{ color: 'var(--accent-primary)', display: 'flex' }}>{icon}</span>
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Core Guides List */}
      <section style={{ marginBottom: '2.75rem' }}>
        <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.75rem' }}>
          {ov.quickGuidesTitle}
        </h2>
        <div style={{ borderTop: '1px solid var(--border)' }}>
          {guides.map(({ to, label, desc }) => (
            <Link key={to} to={to} className="ov-guide-row">
              <div>
                <h3 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.25rem' }}>
                  {label}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', maxWidth: '58ch' }}>
                  {desc}
                </p>
              </div>
              <ArrowRight size={19} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
            </Link>
          ))}
        </div>
      </section>

      {/* Calm Overwhelmed Support Strip */}
      <section style={{
        padding: '1.5rem',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--warm-soft)',
        border: '1px solid var(--border)',
      }}>
        <h2 style={{ fontSize: 'var(--text-body)', fontWeight: 700, marginBottom: '0.4rem' }}>
          {ov.emergencyBarTitle}
        </h2>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '60ch', marginBottom: '1.1rem' }}>
          {ov.emergencyBarBody}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <Link to="/app/anda" className="lulla-btn-primary" style={{ padding: '0.55rem 1.2rem', fontSize: 'var(--text-sm)' }}>
            {ov.emergencyBarCta}
          </Link>
          <a
            href="tel:1700"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-primary)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              textDecoration: 'underline',
              padding: '0.4rem 0.5rem',
            }}
          >
            <Phone size={15} /> {t.topics.callHelpline}
          </a>
        </div>
      </section>
    </div>
  );
}
