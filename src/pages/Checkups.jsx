import { useState, useEffect } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { useI18n } from '../data/i18n';

const STORAGE_KEY = 'lulla_checkups_done_v1';

const CHECKUPS_CONTENT = {
  is: {
    title: 'Skoðanir og bólusetningar',
    intro: 'Ung- og smábarnavernd á heilsugæslustöðvum er gjaldfrjáls fyrir öll sjúkratryggð börn á Íslandi. Hér sérðu helstu skoðanir og bólusetningar frá fæðingu til 18 mánaða og getur merkt við þær sem lokið er.',
    completedLabel: 'skoðanir merktar',
    vaccinePrefix: 'Bólusetning:',
    sourceNote: 'Yfirlit byggt á leiðbeiningum Heilsuveru, Heilsugæslunnar og Embættis landlæknis. Nákvæm dagsetning og bólusetningaráætlun getur breyst; hafðu samband við þína heilsugæslustöð eða skoðaðu Mínar síður á Heilsuveru.',
    heilsuveraLabel: 'Opna Heilsuveru',
    visits: [
      {
        id: 'v-1-6w',
        age: '1–6 vikna',
        title: 'Heimavitjanir hjúkrunarfræðings',
        details: 'Þyngd, höfuðummál, brjóstagjöf eða pelagjöf, D-vítamín og líðan foreldra eftir fæðingu.',
      },
      {
        id: 'v-6w',
        age: '6 vikna',
        title: 'Skoðun hjá hjúkrunarfræðingi og lækni',
        details: 'Almenn læknisskoðun, mjaðma- og þroskamat, vöxtur og svefnumhverfi.',
        vaccine: '1. skammtur gegn rótaveiru (munndropar).',
      },
      {
        id: 'v-9w',
        age: '9 vikna',
        title: 'Skoðun hjá hjúkrunarfræðingi',
        details: 'Vaxtarmæling, augnsamband, bros, magatími og stuðningur við foreldra.',
      },
      {
        id: 'v-3m',
        age: '3 mánaða',
        title: 'Skoðun hjá hjúkrunarfræðingi og lækni',
        details: 'Þroskamat, vöxtur, höfuðstjórn og svefnvenjur.',
        vaccine: '2. skammtur gegn rótaveiru + fyrstu stungubólusetningar (kíghósti, barnaveiki, stífkrampi, Hib, mænusótt, pneumókokkar).',
      },
      {
        id: 'v-5m',
        age: '5 mánaða',
        title: 'Skoðun hjá hjúkrunarfræðingi',
        details: 'Vöxtur, hreyfiþroski og undirbúningur fyrir fasta fæðu kringum 6 mánaða aldur.',
        vaccine: '2. skammtur almennra barnabólusetninga.',
      },
      {
        id: 'v-6m',
        age: '6 mánaða',
        title: 'Skoðun hjá hjúkrunarfræðingi og lækni',
        details: 'Þroskamat, fyrsta fasta fæðan, járnríkur matur, D-vítamín/Krakkalýsi og slysavarnir.',
      },
      {
        id: 'v-8m',
        age: '8 mánaða',
        title: 'Skoðun hjá hjúkrunarfræðingi',
        details: 'Hreyfiþroski (sitja/skríða), fjölbreytni í fastri fæðu og tannhirða frá fyrstu tönn.',
      },
      {
        id: 'v-10m',
        age: '10 mánaða',
        title: 'Skoðun hjá hjúkrunarfræðingi',
        details: 'Samskipti, hjal, málskilningur og barnhelding heimilisins.',
      },
      {
        id: 'v-12m',
        age: '12 mánaða',
        title: 'Eins árs skoðun',
        details: 'Vöxtur, þroski, fjölskyldumatur, svefn og bakvísandi bílstóll.',
        vaccine: '3. skammtur almennra barnabólusetninga og pneumókokka.',
      },
      {
        id: 'v-18m',
        age: '18 mánaða',
        title: 'Átján mánaða skoðun hjá hjúkrunarfræðingi og lækni',
        details: 'Mál- og félagsþroski, göngulag, leikur og heilsufarsskoðun.',
        vaccine: 'MMR bólusetning (mislingar, hettusótt, rauðir hundar).',
      },
    ],
  },

  en: {
    title: 'Checkups & vaccines',
    intro: 'Infant and toddler health care at Icelandic health clinics is free for all insured children. Track routine checkups and standard vaccinations from birth to 18 months below.',
    completedLabel: 'visits checked off',
    vaccinePrefix: 'Vaccination:',
    sourceNote: 'Based on guidance from Heilsuvera, Heilsugæslan, and the Directorate of Health in Iceland. Exact schedules may vary; confirm details with your clinic or on Heilsuvera.',
    heilsuveraLabel: 'Open Heilsuvera',
    visits: [
      {
        id: 'v-1-6w',
        age: '1–6 weeks',
        title: 'Nurse home visits',
        details: 'Weight, head circumference, feeding support, vitamin D, and parent wellbeing after birth.',
      },
      {
        id: 'v-6w',
        age: '6 weeks',
        title: 'Nurse and doctor checkup',
        details: 'Physical exam, hip and developmental check, growth, and safe sleep.',
        vaccine: '1st dose rotavirus vaccine (oral drops).',
      },
      {
        id: 'v-9w',
        age: '9 weeks',
        title: 'Nurse checkup',
        details: 'Growth check, eye contact, social smiling, tummy time, and parent support.',
      },
      {
        id: 'v-3m',
        age: '3 months',
        title: 'Nurse and doctor checkup',
        details: 'Developmental check, growth, head control, and sleep patterns.',
        vaccine: '2nd dose rotavirus + first routine injections (DTaP-IPV-Hib and pneumococcal).',
      },
      {
        id: 'v-5m',
        age: '5 months',
        title: 'Nurse checkup',
        details: 'Growth, motor skills, and preparing to start solid foods around 6 months.',
        vaccine: '2nd dose of routine infant vaccinations.',
      },
      {
        id: 'v-6m',
        age: '6 months',
        title: 'Nurse and doctor checkup',
        details: 'Developmental review, starting solids, iron-rich foods, vitamin D/Krakkalýsi, and home safety.',
      },
      {
        id: 'v-8m',
        age: '8 months',
        title: 'Nurse checkup',
        details: 'Mobility (sitting/crawling), expanding textures, and brushing from the first tooth.',
      },
      {
        id: 'v-10m',
        age: '10 months',
        title: 'Nurse checkup',
        details: 'Communication, babbling, understanding words, and childproofing.',
      },
      {
        id: 'v-12m',
        age: '12 months',
        title: 'One-year checkup',
        details: 'Growth, milestones, family meals, sleep, and rear-facing car seat safety.',
        vaccine: '3rd dose of routine vaccinations and pneumococcal booster.',
      },
      {
        id: 'v-18m',
        age: '18 months',
        title: '18-month nurse and doctor checkup',
        details: 'Language and social development, walking, play, and full health check.',
        vaccine: 'MMR vaccine (measles, mumps, rubella).',
      },
    ],
  },

  pl: {
    title: 'Bilanse i szczepienia',
    intro: 'Opieka nad niemowlętami i małymi dziećmi w islandzkich przychodniach jest bezpłatna dla ubezpieczonych dzieci. Śledź rutynowe bilanse i szczepienia od narodzin do 18 miesięcy.',
    completedLabel: 'wizyt oznaczonych',
    vaccinePrefix: 'Szczepienie:',
    sourceNote: 'Na podstawie wytycznych Heilsuvera, Heilsugæslan i Dyrekcji Zdrowia w Islandii. Szczegóły potwierdzaj w swojej przychodni lub na Heilsuvera.',
    heilsuveraLabel: 'Otwórz Heilsuvera',
    visits: [
      {
        id: 'v-1-6w',
        age: '1–6 tyg.',
        title: 'Wizyty domowe pielęgniarki',
        details: 'Waga, obwód głowy, wsparcie w karmieniu, witamina D i samopoczucie rodziców.',
      },
      {
        id: 'v-6w',
        age: '6 tyg.',
        title: 'Wizyta u pielęgniarki i lekarza',
        details: 'Badanie lekarskie, ocena bioder i rozwoju, wzrost oraz bezpieczny sen.',
        vaccine: '1. dawka przeciw rotawirusom (krople doustne).',
      },
      {
        id: 'v-9w',
        age: '9 tyg.',
        title: 'Wizyta u pielęgniarki',
        details: 'Pomiar wzrostu, kontakt wzrokowy, uśmiech, czas na brzuszku.',
      },
      {
        id: 'v-3m',
        age: '3 mies.',
        title: 'Wizyta u pielęgniarki i lekarza',
        details: 'Ocena rozwoju, trzymanie głowy i rytm snu.',
        vaccine: '2. dawka przeciw rotawirusom + pierwsze szczepienia w zastrzyku (DTaP-IPV-Hib i pneumokoki).',
      },
      {
        id: 'v-5m',
        age: '5 mies.',
        title: 'Wizyta u pielęgniarki',
        details: 'Wzrost, rozwój ruchowy i przygotowanie do rozszerzania diety około 6. miesiąca.',
        vaccine: '2. dawka rutynowych szczepień niemowlęcych.',
      },
      {
        id: 'v-6m',
        age: '6 mies.',
        title: 'Wizyta u pielęgniarki i lekarza',
        details: 'Ocena rozwoju, pierwsze stałe posiłki, żelazo, witamina D/Krakkalýsi i bezpieczeństwo.',
      },
      {
        id: 'v-8m',
        age: '8 mies.',
        title: 'Wizyta u pielęgniarki',
        details: 'Rozwój ruchowy (siadanie/raczkowanie), konsystencje posiłków i mycie pierwszego ząbka.',
      },
      {
        id: 'v-10m',
        age: '10 mies.',
        title: 'Wizyta u pielęgniarki',
        details: 'Komunikacja, gaworzenie, rozumienie słów i zabezpieczenie domu.',
      },
      {
        id: 'v-12m',
        age: '12 mies.',
        title: 'Bilans rocznego dziecka',
        details: 'Wzrost, rozwój, wspólne posiłki rodzinne, sen i fotelik tyłem do kierunku jazdy.',
        vaccine: '3. dawka rutynowych szczepień oraz dawka przypominająca przeciw pneumokokom.',
      },
      {
        id: 'v-18m',
        age: '18 mies.',
        title: 'Bilans 18 miesięcy u pielęgniarki i lekarza',
        details: 'Rozwój mowy i społeczny, chodzenie, zabawa oraz pełne badanie zdrowia.',
        vaccine: 'Szczepienie MMR (odra, świnka, różyczka).',
      },
    ],
  },
};

export default function Checkups() {
  const { lang } = useI18n();
  const content = CHECKUPS_CONTENT[lang] || CHECKUPS_CONTENT.is;

  const [doneIds, setDoneIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doneIds));
  }, [doneIds]);

  function toggleVisit(id) {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="fade-in" style={{ maxWidth: '780px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.85rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.85rem)' }}>
          {content.title}
        </h1>
        <span className="tabular-nums" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', fontWeight: 600 }}>
          {doneIds.length}/{content.visits.length} {content.completedLabel}
        </span>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body)', maxWidth: '62ch', marginBottom: '2.25rem' }}>
        {content.intro}
      </p>

      <div style={{ borderTop: '1px solid var(--border)', marginBottom: '2.5rem' }}>
        {content.visits.map((visit) => {
          const isDone = doneIds.includes(visit.id);
          return (
            <div
              key={visit.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                gap: '1rem',
                alignItems: 'flex-start',
                padding: '1.35rem 0',
                borderBottom: '1px solid var(--border)',
                opacity: isDone ? 0.72 : 1,
                transition: 'opacity 160ms var(--ease-out)',
              }}
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={isDone}
                aria-label={`${visit.age} — ${visit.title}`}
                onClick={() => toggleVisit(visit.id)}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '7px',
                  border: `1.5px solid ${isDone ? 'var(--accent-primary)' : 'var(--border)'}`,
                  background: isDone ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                  color: 'var(--btn-text)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  marginTop: 2,
                  flexShrink: 0,
                }}
              >
                {isDone && <Check size={15} strokeWidth={2.5} />}
              </button>

              <div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--accent-primary)', marginBottom: '0.2rem' }}>
                  {visit.age}
                </div>
                <h2 style={{
                  fontSize: 'var(--text-body)',
                  fontWeight: 700,
                  marginBottom: '0.35rem',
                  textDecoration: isDone ? 'line-through' : 'none',
                }}>
                  {visit.title}
                </h2>
                <p style={{ fontSize: 'var(--text-body)', color: 'var(--text-secondary)', maxWidth: '58ch' }}>
                  {visit.details}
                </p>
                {visit.vaccine && (
                  <p style={{
                    marginTop: '0.55rem',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)',
                    background: 'var(--accent-soft)',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    maxWidth: '58ch',
                  }}>
                    <strong>{content.vaccinePrefix}</strong> {visit.vaccine}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <section style={{
        padding: '1.4rem 1.6rem',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
      }}>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '60ch', marginBottom: '1rem' }}>
          {content.sourceNote}
        </p>
        <a
          href="https://www.heilsuvera.is"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--accent-primary)',
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
            textDecoration: 'underline',
          }}
        >
          {content.heilsuveraLabel} <ExternalLink size={14} />
        </a>
      </section>
    </div>
  );
}
