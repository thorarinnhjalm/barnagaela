import { Link } from 'react-router-dom';
import {
  Phone,
  ExternalLink,
  HeartHandshake,
  Stethoscope,
  FileText,
  Baby,
  CloudSun,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { useI18n } from '../data/i18n';

const GUIDE_CONTENT = {
  is: {
    eyebrow: 'Að eignast barn á Íslandi',
    title: 'Hagnýt leiðsögn fyrir nýja foreldra',
    intro:
      'Yfirlit yfir helstu þjónustu, símanúmer, réttindi og hagnýt ráð fyrir foreldra ungra barna á Íslandi — allt á einum stað, líka þegar þú ert án netsambands.',
    contactsTitle: 'Mikilvæg númer og vefir',
    contacts: [
      {
        label: 'Neyðarlínan',
        value: '112',
        href: 'tel:112',
        note: 'Bráðavandi og lífshætta allan sólarhringinn',
        urgent: true,
      },
      {
        label: 'Heilsuvera — símaráðgjöf',
        value: '1700',
        href: 'tel:1700',
        note: 'Hjúkrunarfræðingar svara allan sólarhringinn',
      },
      {
        label: 'Eitrunarmiðstöð',
        value: '543 2222',
        href: 'tel:+3545432222',
        note: 'Sólarhringsráðgjöf vegna gruns um eitrun',
      },
      {
        label: 'Heilsuvera.is',
        value: 'heilsuvera.is',
        href: 'https://www.heilsuvera.is',
        note: 'Tímabókanir, netspjall, bólusetningar og lyfseðlar',
        external: true,
      },
    ],
    sections: [
      {
        id: 'midwife',
        icon: 'midwife',
        term: 'Heimaþjónusta ljósmæðra',
        title: 'Heimavitjun ljósmóður fyrstu vikuna',
        summary:
          'Eftir fæðingu eiga foreldrar rétt á gjaldfrjálsri heimaþjónustu ljósmóður fyrstu 7–10 dagana eftir útskrift af fæðingardeild.',
        bullets: [
          'Ljósmóðir kemur heim, fylgist með þyngd barnsins, gulu, nafla og næringu (brjóstagjöf eða pelagjöf).',
          'Hún metur líka líkamlega og andlega líðan móður eftir fæðingu og tekur nýburaskimun (hælstungu) um 2.–3. dag.',
          'Best er að finna ljósmóður í heimaþjónustu áður en barnið fæðist; þjónustan er gjaldfrjáls fyrir sjúkratryggða.',
        ],
      },
      {
        id: 'clinic',
        icon: 'clinic',
        term: 'Ung- og smábarnavernd',
        title: 'Heilsugæslan — gjaldfrjálsar skoðanir og bólusetningar',
        summary:
          'Þegar heimaþjónustu ljósmóður lýkur tekur ung- og smábarnavernd á þinni heilsugæslustöð við og fylgir barninu gjaldfrjálst til skólaaldurs.',
        bullets: [
          'Hjúkrunarfræðingur kemur í heimavitjanir fyrstu vikurnar (1–6 vikna) áður en skoðanir færast á heilsugæslustöðina.',
          'Reglulegar vaxtar- og þroskamælingar ásamt almennum barnabólusetningum eru gjaldfrjálsar.',
          'Mælt er með daglegum D-vítamíndropum frá 1–2 vikna aldri.',
        ],
        internalLink: {
          to: '/app/skodanir',
          label: 'Skoða gátlista fyrir skoðanir og bólusetningar',
        },
      },
      {
        id: 'leave',
        icon: 'leave',
        term: 'Fæðingarorlofssjóður',
        title: 'Fæðingarorlof og fæðingarstyrkur',
        summary:
          'Foreldrar á Íslandi eiga sjálfstæðan rétt á fæðingarorlofi samtals í 12 mánuði vegna hvers barns (6 mánuðir á hvort foreldri, með heimild til að framselja allt að 6 vikur).',
        bullets: [
          'Einstætt foreldri á rétt á allt að 12 mánaða fæðingarorlofi.',
          'Foreldrar í fullu námi eða utan vinnumarkaðar geta átt rétt á fæðingarstyrk.',
          'Sækja þarf um á Ísland.is með rafrænum skilríkjum að minnsta kosti 6 vikum fyrir áætlaðan fæðingardag.',
        ],
        externalLink: {
          href: 'https://island.is/faedingarorlof',
          label: 'Fæðingarorlof á Ísland.is',
        },
      },
      {
        id: 'preschool',
        icon: 'preschool',
        term: 'Leikskóli og dagforeldrar',
        title: 'Umsókn um leikskóla og dagforeldra',
        summary:
          'Biðlistar í leikskóla eru mismunandi eftir sveitarfélögum, svo það borgar sig að skrá barnið strax og kennitala er komin.',
        bullets: [
          'Sæktu um leikskólapláss á vef þíns sveitarfélags (t.d. Vala eða Mínar síður) strax eftir að barnið fær kennitölu.',
          'Flest börn hefja leikskólagöngu á aldrinum 12–18 mánaða.',
          'Dagforeldrar brúa oft bilið frá lokum fæðingarorlofs þar til leikskólapláss losnar; sveitarfélög niðurgreiða hluta dvalargjaldsins.',
        ],
      },
      {
        id: 'weather',
        icon: 'weather',
        term: 'Íslenskt veður og árstíðir',
        title: 'Útisvefn, ullarföt og bjartar sumarnætur',
        summary:
          'Veður og birta á Íslandi krefjast smá aðlögunar en með einföldum venjum gengur daglegt líf með ungbarn mjög vel allt árið.',
        bullets: [
          'Útisvefn í vagni: Skjólgóður staður, gott loftflæði og ullarlag næst húð. Ekki breiða þykkt teppi yfir opið á vagninum. Finndu hitann í hnakkanum á barninu (hlýtt, ekki sveitt) og svæfðu inni í miklum vindi, úrkomu eða frosti undir um −10 °C.',
          'Ullarlög: Mjúk merínóull heldur hita betur en bómull í rökum íslenskum vindi og andar vel ef barnið hitnar.',
          'Bjartar sumarnætur: Góðar myrkvunargardínur (eða færanleg myrkvunartjöld í ferðalög) hjálpa börnum að sofna og sofa lengur frá maí til ágúst.',
        ],
      },
    ],
    footerNote:
      'Upplýsingar eru til almennrar leiðbeiningar. Reglur um fæðingarorlof, leikskóla og heilbrigðisþjónustu geta breyst — staðfestu alltaf nýjustu upplýsingar hjá Heilsuveru, Ísland.is eða þínu sveitarfélagi.',
  },

  en: {
    eyebrow: 'Having a baby in Iceland',
    title: 'A practical guide for parents in Iceland',
    intro:
      'Everything you need to navigate Icelandic healthcare, parental leave, childcare, and weather with a baby — written clearly for international and local parents alike, and available offline.',
    contactsTitle: 'Essential numbers & portals',
    contacts: [
      {
        label: 'Emergency',
        value: '112',
        href: 'tel:112',
        note: '24/7 ambulance, police, and urgent emergencies',
        urgent: true,
      },
      {
        label: 'Medical Helpline',
        value: '1700',
        href: 'tel:1700',
        note: '24/7 nurses for medical advice (English spoken)',
      },
      {
        label: 'Poison Control',
        value: '543 2222',
        href: 'tel:+3545432222',
        note: '24/7 Eitrunarmiðstöð for suspected poisoning',
      },
      {
        label: 'Heilsuvera.is',
        value: 'heilsuvera.is',
        href: 'https://www.heilsuvera.is',
        note: 'Health records, online nurse chat, and appointments',
        external: true,
      },
    ],
    sections: [
      {
        id: 'midwife',
        icon: 'midwife',
        term: 'Heimaþjónusta ljósmæðra',
        title: 'Free midwife home visits (first week)',
        summary:
          'After birth, insured parents in Iceland are entitled to free home visits from a midwife during the first 7–10 days after leaving the hospital.',
        bullets: [
          'Your midwife visits you at home to check baby’s weight, jaundice, umbilical cord, and feeding (breast or bottle).',
          'She also checks on the mother’s physical and emotional recovery and performs the routine newborn heel-prick screening around day 2–3.',
          'Arrange your home-visit midwife during pregnancy through your clinic or directly; English-speaking midwives are widely available.',
        ],
      },
      {
        id: 'clinic',
        icon: 'clinic',
        term: 'Ung- og smábarnavernd',
        title: 'Infant health clinics — free checkups & vaccines',
        summary:
          'Once midwife home visits wrap up, your local health clinic (heilsugæslustöð) takes over with completely free checkups and standard childhood vaccinations.',
        bullets: [
          'A public health nurse visits your home during weeks 1–6 before appointments move to your local clinic.',
          'Regular growth, hearing, hip, and developmental checks plus all routine vaccines are free for insured children.',
          'Daily vitamin D drops are recommended from 1–2 weeks of age due to Iceland’s northern latitude.',
        ],
        internalLink: {
          to: '/app/skodanir',
          label: 'Open checkups & vaccination checklist',
        },
      },
      {
        id: 'leave',
        icon: 'leave',
        term: 'Fæðingarorlofssjóður',
        title: 'Maternity & Paternity Leave Fund',
        summary:
          'Parents in Iceland each have an independent right to 6 months of paid parental leave (12 months total per child), with up to 6 weeks transferable between parents.',
        bullets: [
          'Single parents are entitled to up to 12 months of leave.',
          'Full-time students or parents not currently in the workforce may qualify for a birth grant (Fæðingarstyrkur).',
          'Apply online at island.is using electronic ID (rafræn skilríki) at least 6 weeks before your expected due date.',
        ],
        externalLink: {
          href: 'https://island.is/en/maternity-paternity-leave',
          label: 'Parental leave on Ísland.is',
        },
      },
      {
        id: 'preschool',
        icon: 'preschool',
        term: 'Leikskóli & dagforeldrar',
        title: 'Preschool & day-care registration tips',
        summary:
          'Waitlists for municipal preschools (leikskóli) vary by town and neighborhood, so early registration makes a big difference.',
        bullets: [
          'Apply on your municipality’s website (e.g. Vala or Mínar síður) as soon as your baby receives their national ID number (kennitala).',
          'Most children start preschool between 12 and 18 months of age.',
          'Licensed home day-care providers (dagforeldrar) often bridge the gap between parental leave and preschool; municipalities generally subsidize part of the monthly cost.',
        ],
      },
      {
        id: 'weather',
        icon: 'weather',
        term: 'Veður & árstíðir',
        title: 'Icelandic weather, wool layers & bright summers',
        summary:
          'Icelandic babies sleep outdoors year-round and thrive through midnight sun and winter wind with a few simple local habits.',
        bullets: [
          'Outdoor stroller naps (útisvefn): Park out of the wind, keep airflow open (never drape a thick blanket over the hood), check baby’s neck for warmth rather than hands, and nap indoors during strong wind, heavy rain, or below roughly −10 °C.',
          'Wool layers (ullarföt): Soft merino wool next to the skin regulates warmth far better than cotton in damp, windy weather.',
          'Bright summer nights: From May to August, blackout curtains (myrkvunargardínur) or travel suction blinds are essential to help babies settle and avoid 5 AM wake-ups.',
        ],
      },
    ],
    footerNote:
      'This guide is for practical orientation. Rules on parental leave, childcare, and healthcare can change — always confirm current details with Heilsuvera, Ísland.is, or your municipality.',
  },

  pl: {
    eyebrow: 'Dziecko w Islandii',
    title: 'Praktyczny przewodnik dla rodziców w Islandii',
    intro:
      'Najważniejsze informacje o opiece zdrowotnej, urlopie rodzicielskim, żłobkach i islandzkiej pogodzie w jednym miejscu — dostępne także w trybie offline.',
    contactsTitle: 'Ważne numery i portale',
    contacts: [
      {
        label: 'Numer alarmowy',
        value: '112',
        href: 'tel:112',
        note: 'Nagłe wypadki i zagrożenie życia, czynny 24/7',
        urgent: true,
      },
      {
        label: 'Infolinia medyczna',
        value: '1700',
        href: 'tel:1700',
        note: 'Porady pielęgniarskie 24/7 (również po angielsku)',
      },
      {
        label: 'Centrum zatruć',
        value: '543 2222',
        href: 'tel:+3545432222',
        note: 'Eitrunarmiðstöð — pomoc 24/7 przy podejrzeniu zatrucia',
      },
      {
        label: 'Heilsuvera.is',
        value: 'heilsuvera.is',
        href: 'https://www.heilsuvera.is',
        note: 'Wizyty, czat z pielęgniarką, szczepienia i recepty',
        external: true,
      },
    ],
    sections: [
      {
        id: 'midwife',
        icon: 'midwife',
        term: 'Heimaþjónusta ljósmæðra',
        title: 'Bezpłatne wizyty domowe położnej (pierwszy tydzień)',
        summary:
          'Po porodzie ubezpieczeni rodzice w Islandii mają prawo do bezpłatnych wizyt domowych położnej przez pierwsze 7–10 dni po wyjściu ze szpitala.',
        bullets: [
          'Położna przychodzi do domu, kontroluje wagę dziecka, żółtaczkę, pępek oraz karmienie (piersią lub butelką).',
          'Sprawdza także stan fizyczny i psychiczny mamy po porodzie oraz pobiera krew z piętki na badanie przesiewowe noworodków (2.–3. doba).',
          'Warto umówić położną jeszcze w ciąży przez swoją przychodnię lub bezpośrednio.',
        ],
      },
      {
        id: 'clinic',
        icon: 'clinic',
        term: 'Ung- og smábarnavernd',
        title: 'Przychodnia dla niemowląt — bezpłatne bilanse i szczepienia',
        summary:
          'Po zakończeniu wizyt położnej opiekę przejmuje lokalna przychodnia (heilsugæslustöð). Wszystkie rutynowe bilanse i szczepienia są bezpłatne.',
        bullets: [
          'Pielęgniarka przychodzi na wizyty domowe w pierwszych 1–6 tygodniach, a kolejne spotkania odbywają się w przychodni.',
          'Regularne pomiary wzrostu, ocena rozwoju oraz obowiązkowy kalendarz szczepień są darmowe dla ubezpieczonych dzieci.',
          'Ze względu na małą ilość słońca zaleca się codzienne podawanie kropli z witaminą D już od 1–2 tygodnia życia.',
        ],
        internalLink: {
          to: '/app/skodanir',
          label: 'Otwórz listę bilansów i szczepień',
        },
      },
      {
        id: 'leave',
        icon: 'leave',
        term: 'Fæðingarorlofssjóður',
        title: 'Urlop macierzyński i ojcowski',
        summary:
          'Każdemu z rodziców w Islandii przysługuje niezależne prawo do 6 miesięcy płatnego urlopu rodzicielskiego (łącznie 12 miesięcy na dziecko), z możliwością przekazania do 6 tygodni drugiemu rodzicowi.',
        bullets: [
          'Samotny rodzic ma prawo do 12 miesięcy urlopu rodzicielskiego.',
          'Studenci dzienni lub osoby nieaktywne zawodowo mogą ubiegać się o świadczenie Fæðingarstyrkur.',
          'Wniosek składa się online na island.is za pomocą podpisu elektronicznego (rafræn skilríki) co najmniej 6 tygodni przed terminem porodu.',
        ],
        externalLink: {
          href: 'https://island.is/en/maternity-paternity-leave',
          label: 'Urlop rodzicielski na Ísland.is',
        },
      },
      {
        id: 'preschool',
        icon: 'preschool',
        term: 'Leikskóli i dagforeldrar',
        title: 'Przedszkole i dzienni opiekunowie — wskazówki',
        summary:
          'Czas oczekiwania na miejsce w przedszkolu gminnym (leikskóli) zależy od gminy, dlatego warto zapisać dziecko jak najwcześniej.',
        bullets: [
          'Złóż wniosek na stronie swojej gminy (np. Vala lub Mínar síður), gdy tylko dziecko otrzyma numer identyfikacyjny kennitala.',
          'Większość dzieci zaczyna leikskóli w wieku 12–18 miesięcy.',
          'Licencjonowani opiekunowie domowi (dagforeldrar) często wypełniają lukę między końcem urlopu a przedszkolem; gminy zazwyczaj dopłacają do opieki.',
        ],
      },
      {
        id: 'weather',
        icon: 'weather',
        term: 'Pogoda i pory roku',
        title: 'Drzemki na zewnątrz, wełna i jasne letnie noce',
        summary:
          'Islandzka pogoda i białe noce wymagają kilku prostych nawyków, dzięki którym codzienność z maluszkiem jest spokojna przez cały rok.',
        bullets: [
          'Drzemki w wózku na dworze (útisvefn): Ustaw wózek w osłoniętym od wiatru miejscu, nie zakrywaj otworu grubym kocem (ogranicza dopływ powietrza), sprawdzaj ciepło na karku dziecka i śpij w domu przy silnym wietrze, ulewie lub mrozie poniżej ok. −10 °C.',
          'Warstwy z wełny (ullarföt): Miękka wełna merino przy skórze utrzymuje ciepło i odprowadza wilgoć znacznie lepiej niż bawełna.',
          'Jasne letnie noce: Od maja do sierpnia dobre zasłony zaciemniające (myrkvunargardínur) lub przenośne zasłonki na przyssawki pomagają w spokojnym śnie.',
        ],
      },
    ],
    footerNote:
      'Przewodnik ma charakter informacyjny. Przepisy dotyczące urlopu, opieki i służby zdrowia mogą się zmieniać — aktualne zasady zawsze sprawdzaj na Heilsuvera, Ísland.is lub w swojej gminie.',
  },
};

const SECTION_ICONS = {
  midwife: HeartHandshake,
  clinic: Stethoscope,
  leave: FileText,
  preschool: Baby,
  weather: CloudSun,
};

export default function IcelandGuide() {
  const { lang } = useI18n();
  const content = GUIDE_CONTENT[lang] || GUIDE_CONTENT.is;

  return (
    <div
      className="fade-in"
      style={{
        maxWidth: '780px',
        margin: '0 auto',
        padding: 'clamp(1.75rem, 4vw, 3.25rem) clamp(1.25rem, 3vw, 2rem)',
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: '2.25rem' }}>
        <div
          style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 600,
            color: 'var(--accent-primary)',
            marginBottom: '0.5rem',
          }}
        >
          {content.eyebrow}
        </div>
        <h1
          style={{
            fontSize: 'clamp(2rem, 5vw, 2.85rem)',
            marginBottom: '0.85rem',
          }}
        >
          {content.title}
        </h1>
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            maxWidth: '62ch',
          }}
        >
          {content.intro}
        </p>
      </header>

      {/* Essential Numbers & Health Portals */}
      <section
        aria-labelledby="iceland-contacts-heading"
        style={{ marginBottom: '2.75rem' }}
      >
        <h2
          id="iceland-contacts-heading"
          style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--text-secondary)',
            marginBottom: '0.85rem',
          }}
        >
          {content.contactsTitle}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.85rem',
          }}
        >
          {content.contacts.map((item) => {
            const isUrgent = Boolean(item.urgent);
            return (
              <a
                key={item.value}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  padding: '1.1rem 1.2rem',
                  borderRadius: 'var(--radius-lg)',
                  background: isUrgent ? 'var(--warm-soft)' : 'var(--bg-secondary)',
                  border: `1px solid ${isUrgent ? 'var(--warm-accent)' : 'var(--border)'}`,
                  textDecoration: 'none',
                  color: 'var(--text-primary)',
                  transition: 'transform 160ms var(--ease-out), border-color 160ms var(--ease-out)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      color: isUrgent ? 'var(--warm-accent)' : 'var(--text-secondary)',
                    }}
                  >
                    {item.label}
                  </span>
                  {item.external ? (
                    <ExternalLink
                      size={15}
                      style={{ color: 'var(--accent-primary)', flexShrink: 0 }}
                    />
                  ) : isUrgent ? (
                    <ShieldAlert
                      size={16}
                      style={{ color: 'var(--warm-accent)', flexShrink: 0 }}
                    />
                  ) : (
                    <Phone
                      size={15}
                      style={{ color: 'var(--accent-primary)', flexShrink: 0 }}
                    />
                  )}
                </div>

                <div
                  className="tabular-nums"
                  style={{
                    fontSize: 'var(--text-heading)',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: isUrgent ? 'var(--warm-accent)' : 'var(--accent-primary)',
                    lineHeight: 1.2,
                  }}
                >
                  {item.value}
                </div>

                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                  }}
                >
                  {item.note}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* Editorial Guide Sections */}
      <div style={{ borderTop: '1px solid var(--border)', marginBottom: '2.5rem' }}>
        {content.sections.map((section) => {
          const Icon = SECTION_ICONS[section.icon] || HeartHandshake;
          return (
            <article
              key={section.id}
              style={{
                padding: '1.85rem 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  marginBottom: '0.55rem',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '10px',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={17} strokeWidth={2} />
                </span>
                <span
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  {section.term}
                </span>
              </div>

              <h2
                style={{
                  fontSize: 'var(--text-heading)',
                  marginBottom: '0.65rem',
                }}
              >
                {section.title}
              </h2>

              <p
                style={{
                  fontSize: 'var(--text-body)',
                  color: 'var(--text-primary)',
                  maxWidth: '62ch',
                  marginBottom: '1rem',
                }}
              >
                {section.summary}
              </p>

              <ul
                style={{
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  maxWidth: '62ch',
                }}
              >
                {section.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '10px minmax(0, 1fr)',
                      gap: '0.65rem',
                      alignItems: 'baseline',
                      fontSize: 'var(--text-body)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '999px',
                        background: 'var(--accent-primary)',
                        display: 'inline-block',
                        transform: 'translateY(-2px)',
                      }}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {section.internalLink && (
                <div style={{ marginTop: '1.15rem' }}>
                  <Link
                    to={section.internalLink.to}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.6rem 1.05rem',
                      borderRadius: '999px',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    <span>{section.internalLink.label}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              )}

              {section.externalLink && (
                <div style={{ marginTop: '1.15rem' }}>
                  <a
                    href={section.externalLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: 'var(--accent-primary)',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      textDecoration: 'underline',
                    }}
                  >
                    <span>{section.externalLink.label}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Footer Note */}
      <footer
        style={{
          padding: '1.35rem 1.55rem',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border)',
        }}
      >
        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--text-secondary)',
            maxWidth: '62ch',
          }}
        >
          {content.footerNote}
        </p>
      </footer>
    </div>
  );
}
