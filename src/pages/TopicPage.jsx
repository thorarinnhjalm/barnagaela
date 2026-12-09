import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, ArrowRight, ExternalLink } from 'lucide-react';
import AccordionItem from '../components/AccordionItem';
import BreathingButton from '../components/BreathingButton';
import { useI18n } from '../data/i18n';
import { useBabyAge, AGE_KEYS } from '../data/BabyAgeContext';
import { COURSES_DATA, HATS } from '../data/courses';
import { useTheme } from '../data/ThemeContext';

export function Crying()  { return <TopicPage topicKey="gratur" />; }
export function Sleep()   { return <TopicPage topicKey="svefn" />; }
export function Feeding() { return <TopicPage topicKey="faeding" />; }
export function Illness() { return <TopicPage topicKey="veikindi" />; }
export function Safety()  { return <TopicPage topicKey="oryggi" />; }

const TOPIC_COURSE_MAP = {
  gratur: 'gratur-oroi',
  svefn: 'svefn-0-6',
  faeding: 'fyrsta-faedan',
  veikindi: 'hiti-veikindi',
};

const TOPIC_SOURCES = {
  gratur: [
    { name: 'Heilsuvera', url: 'https://www.heilsuvera.is' },
    { name: 'Embætti landlæknis', url: 'https://island.is/s/landlaeknir' },
  ],
  svefn: [
    { name: 'Heilsuvera', url: 'https://www.heilsuvera.is' },
    { name: 'Embætti landlæknis', url: 'https://island.is/s/landlaeknir' },
  ],
  faeding: [
    { name: 'Heilsuvera', url: 'https://www.heilsuvera.is' },
    { name: 'Embætti landlæknis', url: 'https://island.is/s/landlaeknir' },
  ],
  veikindi: [
    { name: 'Heilsuvera', url: 'https://www.heilsuvera.is' },
    { name: 'Embætti landlæknis', url: 'https://island.is/s/landlaeknir' },
  ],
  oryggi: [
    { name: 'Heilsuvera', url: 'https://www.heilsuvera.is' },
    { name: 'Embætti landlæknis', url: 'https://island.is/s/landlaeknir' },
    { name: 'Samgöngustofa', url: 'https://www.samgongustofa.is' },
  ],
};

const EXTRA_COPY = {
  is: {
    diveDeeper: 'Kafa dýpra · 6 hugsunarhattar',
    openCourse: 'Skoða námskeið',
    sourcesHeading: 'Heimildir',
    sourcesNote: 'Efnið byggir á opinberum íslenskum leiðbeiningum og kemur ekki í stað faglegrar læknisráðgjafar.',
  },
  en: {
    diveDeeper: 'Dive deeper · 6 Thinking Hats',
    openCourse: 'Open course',
    sourcesHeading: 'Sources',
    sourcesNote: 'Guidance is based on official Icelandic health and safety resources and does not replace professional medical advice.',
  },
  pl: {
    diveDeeper: 'Zgłęb temat · 6 Kapeluszy Myślowych',
    openCourse: 'Otwórz kurs',
    sourcesHeading: 'Źródła',
    sourcesNote: 'Treści opierają się na oficjalnych islandzkich wytycznych i nie zastępują profesjonalnej porady medycznej.',
  },
};

function TopicPage({ topicKey }) {
  const { t, lang } = useI18n();
  const { isDark } = useTheme();
  const topic = t.topics[topicKey];
  const { age: selectedAge, setAge: setSelectedAge } = useBabyAge();
  const extra = EXTRA_COPY[lang] || EXTRA_COPY.is;

  const courseId = TOPIC_COURSE_MAP[topicKey];
  const coursePack = COURSES_DATA[lang] || COURSES_DATA.is;
  const linkedCourse = courseId
    ? coursePack?.courses?.find((c) => c.id === courseId)
    : null;
  const sources = TOPIC_SOURCES[topicKey] || TOPIC_SOURCES.gratur;

  const filteredTips = selectedAge === 'all'
    ? topic.tips
    : topic.tips.filter((tip) => !tip.ages || tip.ages.includes(selectedAge));

  return (
    <div className="fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
      <h1 style={{ fontSize: 'clamp(2.1rem, 5vw, 3rem)', marginBottom: '1rem' }}>
        {topic.label}
      </h1>

      <p style={{
        fontSize: 'var(--text-body)',
        color: 'var(--text-secondary)',
        maxWidth: '62ch',
        marginBottom: '2.25rem',
      }}>
        {topic.intro}
      </p>

      {topic.emergency && (
        <section style={{
          background: 'var(--warm-soft)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(1.5rem, 3vw, 2rem)',
          marginBottom: '2.75rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.1rem' }}>
            <AlertTriangle size={20} color="var(--warm-accent)" style={{ flexShrink: 0 }} />
            <h2 style={{ fontSize: 'var(--text-heading)' }}>{topic.emergency.title}</h2>
          </div>

          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {topic.emergency.steps.map((step, i) => (
              <li key={i} style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <span className="tabular-nums" style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 700,
                  color: 'var(--warm-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 1,
                }}>
                  {i + 1}
                </span>
                <span style={{ fontSize: 'var(--text-body)', color: 'var(--text-primary)' }}>{step}</span>
              </li>
            ))}
          </ol>

          {topic.emergency.note && (
            <p style={{ marginTop: '1.1rem', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '58ch' }}>
              {topic.emergency.note}
            </p>
          )}

          <div style={{
            marginTop: '1.5rem',
            padding: '1.5rem 1rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <BreathingButton size={172} compact />
          </div>
        </section>
      )}

      {topicKey === 'gratur' && lang === 'is' && topic.emergency?.steps && (
        <CryingPractice steps={topic.emergency.steps} />
      )}

      {/* Age Filter + Tips */}
      <section style={{ marginBottom: '3rem' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1.25rem',
        }}>
          <h2 style={{ fontSize: 'var(--text-heading)' }}>
            {t.topics.tipsHeading}
          </h2>

          <div className="lulla-segmented" role="tablist" aria-label={t.topics.allAges}>
            {AGE_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selectedAge === key}
                onClick={() => setSelectedAge(key)}
              >
                {t.topics.ageLabels[key]}
              </button>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)' }}>
          {filteredTips.length > 0 ? (
            filteredTips.map((tip, i) => (
              <AccordionItem key={tip.id} title={tip.title} body={tip.body} index={i} defaultOpen={i === 0} />
            ))
          ) : (
            <p style={{ padding: '1.5rem 0', color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>
              {t.topics.emptyAgeFilter}
            </p>
          )}
        </div>
      </section>

      {/* When to Call 1700 / Doctor */}
      {topic.whenToCall && (
        <section style={{
          padding: '1.75rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
        }}>
          <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.9rem' }}>
            {t.topics.whenToCallTitle}
          </h2>
          <ul style={{
            paddingLeft: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            marginBottom: '1.4rem',
            maxWidth: '60ch',
          }}>
            {topic.whenToCall.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <a href="tel:1700" className="lulla-btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: 'var(--text-sm)' }}>
              <Phone size={15} /> {t.topics.callHelpline}
            </a>
            <a
              href="tel:112"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: 'var(--warm-accent)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                textDecoration: 'underline',
              }}
            >
              <Phone size={15} /> {t.topics.callEmergency}
            </a>
          </div>
        </section>
      )}

      {/* Dive deeper — 6 Thinking Hats course card */}
      {linkedCourse && (
        <section style={{ marginTop: '2.25rem' }}>
          <Link
            to={`/app/namskeid/${linkedCourse.id}`}
            style={{
              display: 'block',
              padding: '1.5rem 1.75rem',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'border-color 160ms var(--ease-out)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--accent-primary)' }}>
                {extra.diveDeeper}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }} aria-hidden="true">
                {HATS.map((hat) => (
                  <span
                    key={hat.id}
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: isDark ? hat.dotDark : hat.dotLight,
                    }}
                  />
                ))}
              </span>
            </div>

            <h2 style={{ fontSize: 'var(--text-heading)', marginBottom: '0.45rem' }}>
              {linkedCourse.title}
            </h2>
            <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: '60ch', marginBottom: '1rem' }}>
              {linkedCourse.summary}
            </p>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--accent-primary)',
            }}>
              {extra.openCourse} · {linkedCourse.duration} <ArrowRight size={15} />
            </span>
          </Link>
        </section>
      )}

      {/* Official Icelandic Sources footer */}
      <footer style={{
        marginTop: '2.5rem',
        paddingTop: '1.25rem',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.5rem 1.1rem',
          marginBottom: '0.45rem',
        }}>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {extra.sourcesHeading}:
          </span>
          {sources.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: 'var(--accent-primary)',
                textDecoration: 'underline',
              }}
            >
              {src.name} <ExternalLink size={12} />
            </a>
          ))}
        </div>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '64ch' }}>
          {extra.sourcesNote}
        </p>
      </footer>
    </div>
  );
}

// Tilraun á íslensku. Engum svörum eða upplýsingum um foreldra er safnað.
function CryingPractice({ steps }) {
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);

  return (
    <section
      aria-labelledby="crying-practice-title"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-xl)',
        padding: 'clamp(1.25rem, 3.5vw, 1.85rem)',
        marginBottom: '2.75rem',
      }}
    >
      <h2 id="crying-practice-title" style={{ fontSize: 'var(--text-heading)', marginBottom: '0.5rem' }}>
        Æfðu þig fyrir erfiða stund
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '60ch', marginBottom: '1.1rem' }}>
        Markmiðið: Að geta sagt hvað þú gerir fyrst og hvers vegna ef þú þarft hlé og enginn getur tekið við barninu.
      </p>

      <details style={{ padding: '0.65rem 0', borderTop: '1px solid var(--border)' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--text-primary)' }}>Sjáðu röðina</summary>
        <ol style={{ paddingInlineStart: '1.4rem', display: 'grid', gap: '0.5rem', marginTop: '0.65rem' }}>
          {steps.slice(0, 2).map((step) => (
            <li
              key={step}
              style={{
                padding: '0.6rem 0.85rem',
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-body)',
              }}
            >
              {step}
            </li>
          ))}
        </ol>
      </details>

      <details style={{ padding: '0.65rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--text-primary)' }}>Lestu stutt dæmi</summary>
        <p style={{ marginTop: '0.6rem', color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '60ch' }}>
          Barn Sóleyjar heldur áfram að gráta og hún finnur að hún þarf hlé. Enginn annar er heima. Hún leggur barnið á öruggan stað í rúminu sínu áður en hún fer stutta stund fram. Röðin skiptir máli: barnið þarf að vera öruggt áður en hún tekur hlé.
        </p>
      </details>

      <form
        style={{ marginTop: '1.25rem' }}
        onSubmit={(event) => {
          event.preventDefault();
          setChecked(true);
        }}
      >
        <fieldset style={{
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          minWidth: 0,
          padding: '1rem 1.15rem',
          background: 'var(--bg-primary)',
        }}>
          <legend style={{ fontWeight: 600, fontSize: 'var(--text-sm)', padding: '0 0.4rem', color: 'var(--text-primary)' }}>
            Prófaðu þig í nýju dæmi
          </legend>
          <p style={{ marginBottom: '0.75rem', color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '58ch' }}>
            Þú ert í heimsókn með barnið. Ferðarúmið er tilbúið, barnið grætur og þú þarft smá hlé. Enginn er við hendina til að taka við. Hvað gerirðu fyrst?
          </p>
          <label style={{ display: 'flex', gap: '0.6rem', padding: '0.5rem 0', alignItems: 'flex-start', cursor: 'pointer', color: 'var(--text-primary)', fontSize: 'var(--text-body)' }}>
            <input
              type="radio"
              name="crying-practice"
              value="pause"
              checked={answer === 'pause'}
              onChange={() => { setAnswer('pause'); setChecked(false); }}
              style={{ marginTop: '0.3rem', accentColor: 'var(--accent-primary)' }}
            />
            <span>Fer fram til að róa mig og kem svo aftur til að leggja barnið í rúmið.</span>
          </label>
          <label style={{ display: 'flex', gap: '0.6rem', padding: '0.5rem 0', alignItems: 'flex-start', cursor: 'pointer', color: 'var(--text-primary)', fontSize: 'var(--text-body)' }}>
            <input
              type="radio"
              name="crying-practice"
              value="safe"
              checked={answer === 'safe'}
              onChange={() => { setAnswer('safe'); setChecked(false); }}
              style={{ marginTop: '0.3rem', accentColor: 'var(--accent-primary)' }}
            />
            <span>Legg barnið örugglega í rúmið áður en ég tek mér hlé.</span>
          </label>
          <button
            type="submit"
            disabled={!answer}
            className="lulla-btn-primary"
            style={{
              marginTop: '0.75rem',
              padding: '0.55rem 1.15rem',
              fontSize: 'var(--text-sm)',
              opacity: answer ? 1 : 0.5,
              cursor: answer ? 'pointer' : 'not-allowed',
            }}
          >
            Athuga svarið
          </button>
          <div
            role="status"
            style={{
              marginTop: '0.75rem',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              color: checked ? (answer === 'safe' ? 'var(--accent-primary)' : 'var(--warm-accent)') : 'var(--text-secondary)',
            }}
          >
            {checked && (
              answer === 'safe'
                ? 'Já. Barnið er þá á öruggum stað áður en þú tekur hlé.'
                : 'Röðin skiptir máli: leggðu barnið fyrst á öruggan stað. Taktu hlé á eftir.'
            )}
          </div>
        </fieldset>
      </form>

      <p style={{ fontSize: 'var(--text-sm)', marginTop: '0.9rem' }}>
        <a
          href="https://www.nhs.uk/baby/caring-for-a-newborn/soothing-a-crying-baby/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--accent-primary)', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
        >
          Heimild um grát og öruggt hlé (NHS) <ExternalLink size={12} />
        </a>
      </p>
    </section>
  );
}
