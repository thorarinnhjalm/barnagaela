import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import AccordionItem from '../components/AccordionItem';
import BreathingButton from '../components/BreathingButton';
import { useI18n } from '../data/i18n';

export function Crying()  { return <TopicPage topicKey="gratur" />; }
export function Sleep()   { return <TopicPage topicKey="svefn" />; }
export function Feeding() { return <TopicPage topicKey="faeding" />; }

function TopicPage({ topicKey }) {
  const { t, lang } = useI18n();
  const topic = t.topics[topicKey];

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 3.5rem) 1.5rem' }}>
      <div style={{ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--brown-light)', marginBottom: 6, fontWeight: 500 }}>
        {topic.label}
      </div>
      <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 3.4rem)', marginBottom: '1.25rem' }}>
        {topic.label}.
      </h1>

      <div style={{ background: 'var(--cream-2)', borderRadius: 24, padding: '24px 26px', marginBottom: '2rem', fontFamily: "'DM Serif Display', serif", fontSize: '1.25rem', lineHeight: 1.4, color: 'var(--brown)', textWrap: 'pretty' }}>
        &bdquo;{topic.intro}&rdquo;
      </div>

      {topic.emergency && (
        <div style={{ background: 'linear-gradient(160deg, var(--peach), var(--peach-deep))', borderRadius: 24, padding: '24px 24px 22px', marginBottom: '2.5rem', color: '#3d2818', boxShadow: '0 8px 24px -10px rgba(200,120,80,.4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 32, height: 32, borderRadius: 32, background: 'rgba(255,255,255,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertTriangle size={16} color="#3d2818" />
            </div>
            <h3 style={{ fontSize: '1.4rem', color: '#3d2818' }}>{topic.emergency.title}</h3>
          </div>
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {topic.emergency.steps.map((step, i) => (
              <li key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ width: 22, height: 22, borderRadius: 22, background: 'rgba(255,255,255,.7)', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1, fontFamily: "'DM Serif Display', serif" }}>{i + 1}</span>
                <span style={{ fontSize: '0.95rem', lineHeight: 1.5 }}>{step}</span>
              </li>
            ))}
          </ol>
          {topic.emergency.note && (
            <p style={{ marginTop: 14, fontSize: '0.88rem', fontStyle: 'italic', opacity: 0.85 }}>{topic.emergency.note}</p>
          )}
          <div style={{ marginTop: 18, padding: '20px 16px 16px', borderRadius: 18, background: 'rgba(255,255,255,.35)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1rem', marginBottom: 14, opacity: 0.9 }}>
              {t.breathing.breatheIn.split(' ')[0]}…
            </div>
            <BreathingButton size={180} compact />
          </div>
        </div>
      )}

      {topicKey === 'gratur' && lang === 'is' && <CryingPractice steps={topic.emergency.steps} />}

      <div style={{ fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--brown-light)', margin: '0 4px 14px', fontWeight: 500 }}>
        {t.topics.tipsHeading}
      </div>

      <div style={{ background: 'var(--bg-secondary)', borderRadius: 18, padding: '0 1.5rem', border: '1px solid var(--brown-faint)' }}>
        {topic.tips.map((tip, i) => (
          <AccordionItem key={tip.id} title={tip.title} body={tip.body} index={i} />
        ))}
      </div>
    </div>
  );
}
// Tilraun á íslensku. Engum svörum eða upplýsingum um foreldra er safnað.
function CryingPractice({ steps }) {
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);

  return (
    <section aria-labelledby="crying-practice-title" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--brown-faint)', borderRadius: 20, padding: 'clamp(16px, 4vw, 24px)', marginBottom: '2rem' }}>
      <h2 id="crying-practice-title" style={{ marginBottom: 8 }}>Æfðu þig fyrir erfiða stund</h2>
      <p style={{ marginBottom: 16 }}>Markmiðið: Að geta sagt hvað þú gerir fyrst og hvers vegna ef þú þarft hlé og enginn getur tekið við barninu.</p>

      <details style={{ padding: '10px 0' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Sjáðu röðina</summary>
        <ol style={{ paddingInlineStart: '1.4rem', display: 'grid', gap: 8 }}>
          {steps.slice(0, 2).map(step => <li key={step} style={{ padding: '8px 12px', background: 'var(--cream-2)', borderRadius: 8 }}>{step}</li>)}
        </ol>
      </details>

      <details style={{ padding: '10px 0' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>Lestu stutt dæmi</summary>
        <p style={{ marginTop: 8 }}>Barn Sóleyjar heldur áfram að gráta og hún finnur að hún þarf hlé. Enginn annar er heima. Hún leggur barnið á öruggan stað í rúminu sínu áður en hún fer stutta stund fram. Röðin skiptir máli: barnið þarf að vera öruggt áður en hún tekur hlé.</p>
      </details>

      <form style={{ marginTop: 16 }} onSubmit={event => { event.preventDefault(); setChecked(true); }}>
        <fieldset style={{ border: '1px solid var(--brown-faint)', borderRadius: 12, minWidth: 0, padding: 12 }}>
          <legend style={{ fontWeight: 600 }}>Prófaðu þig í nýju dæmi</legend>
          <p style={{ marginBottom: 8 }}>Þú ert í heimsókn með barnið. Ferðarúmið er tilbúið, barnið grætur og þú þarft smá hlé. Enginn er við hendina til að taka við. Hvað gerirðu fyrst?</p>
          <label style={{ display: 'flex', gap: 8, padding: '8px 0', alignItems: 'flex-start' }}>
            <input type="radio" name="crying-practice" value="pause" checked={answer === 'pause'} onChange={() => { setAnswer('pause'); setChecked(false); }} />
            Fer fram til að róa mig og kem svo aftur til að leggja barnið í rúmið.
          </label>
          <label style={{ display: 'flex', gap: 8, padding: '8px 0', alignItems: 'flex-start' }}>
            <input type="radio" name="crying-practice" value="safe" checked={answer === 'safe'} onChange={() => { setAnswer('safe'); setChecked(false); }} />
            Legg barnið örugglega í rúmið áður en ég tek mér hlé.
          </label>
          <button type="submit" disabled={!answer} style={{ marginTop: 8, background: 'var(--cream-2)', color: 'var(--brown)', border: '1px solid var(--brown-faint)', borderRadius: 8, padding: '8px 12px', font: 'inherit' }}>Athuga svarið</button>
          <div role="status" style={{ marginTop: 8 }}>
            {checked && (answer === 'safe' ? 'Já. Barnið er þá á öruggum stað áður en þú tekur hlé.' : 'Röðin skiptir máli: leggðu barnið fyrst á öruggan stað. Taktu hlé á eftir.')}
          </div>
        </fieldset>
      </form>
      <p style={{ fontSize: '.9rem', marginTop: 12 }}>
        <a href="https://www.nhs.uk/baby/caring-for-a-newborn/soothing-a-crying-baby/">Heimild um grát og öruggt hlé (NHS)</a>
      </p>
    </section>
  );
}
