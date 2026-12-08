import { useState } from 'react';
import { collection, addDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Baby, Users, Copy, Check, Link2, RefreshCw, UserPlus, Trash2, Pencil } from 'lucide-react';
import { db } from '../data/firebase';
import { useAuth } from '../data/AuthContext';
import { useBabies } from '../data/useTrackerData';
import {
  createInviteCode,
  redeemInviteCode,
  removeSharedLink,
  useSharedLinks,
  normalizeInviteCode,
} from '../data/useSharedBabies';
import { useI18n } from '../data/i18n';
import AuthGate from '../components/AuthGate';

const COPARENT_COPY = {
  is: {
    shareTitle: 'Deila með maka',
    shareHint: 'Búðu til 6 stafa boðskóða til að deila skráningum í rauntíma.',
    generateCode: 'Búa til boðskóða',
    generating: 'Bý til kóða…',
    newCode: 'Nýr kóði',
    copy: 'Afrita',
    copied: 'Afritað',
    validFor24h: 'Gildir í 24 klst · einnota',
    coParentCount: (n) => (n === 1 ? '1 maki tengdur' : `${n} makar tengdir`),
    createError: 'Ekki tókst að búa til boðskóða. Reyndu aftur.',
    sharedSectionTitle: 'Deilt með þér',
    sharedBadge: 'Samnýtt',
    unlink: 'Aftengja',
    unlinkConfirm: 'Viltu fjarlægja þetta samnýtta barn af listanum þínum?',
    joinTitle: 'Tengjast barni með boðskóða',
    joinDesc: 'Fékkstu 6 stafa boðskóða frá maka? Sláðu hann inn hér til að tengjast barninu.',
    codeLabel: 'Boðskóði',
    codePlaceholder: 'T.d. K7M4XP',
    joinBtn: 'Tengjast barni',
    joining: 'Tengist…',
    joinSuccess: (name) =>
      name ? `Tengt við ${name}!` : 'Tengt við barnið!',
    errors: {
      'invalid-code': 'Boðskóði þarf að vera 6 stafir (bókstafir og tölur).',
      'not-found': 'Boðskóði fannst ekki. Athugaðu hvort rétt var slegið inn.',
      expired: 'Þessi boðskóði er útrunninn. Biddu um nýjan kóða.',
      'already-used': 'Þessi boðskóði hefur þegar verið notaður.',
      'own-invite': 'Þú getur ekki notað þinn eigin boðskóða.',
      generic: 'Ekki tókst að tengjast. Athugaðu kóðann og reyndu aftur.',
    },
    cancel: 'Hætta við',
  },
  en: {
    shareTitle: 'Share with co-parent',
    shareHint: 'Generate a 6-character invite code to share logs in real time.',
    generateCode: 'Create invite code',
    generating: 'Creating code…',
    newCode: 'New code',
    copy: 'Copy',
    copied: 'Copied',
    validFor24h: 'Valid for 24 hours · single-use',
    coParentCount: (n) => (n === 1 ? '1 co-parent linked' : `${n} co-parents linked`),
    createError: 'Could not create an invite code. Please try again.',
    sharedSectionTitle: 'Shared with you',
    sharedBadge: 'Shared',
    unlink: 'Unlink',
    unlinkConfirm: 'Remove this shared baby from your list?',
    joinTitle: 'Join with invite code',
    joinDesc: 'Got a 6-character invite code from your partner? Enter it below to connect.',
    codeLabel: 'Invite code',
    codePlaceholder: 'e.g. K7M4XP',
    joinBtn: 'Join baby profile',
    joining: 'Connecting…',
    joinSuccess: (name) =>
      name ? `Connected to ${name}!` : 'Connected to baby profile!',
    errors: {
      'invalid-code': 'Invite code must be 6 letters or numbers.',
      'not-found': 'Invite code not found. Double-check the characters.',
      expired: 'This invite code has expired. Ask for a fresh code.',
      'already-used': 'This invite code has already been used.',
      'own-invite': 'You cannot redeem your own invite code.',
      generic: 'Could not redeem invite code. Please try again.',
    },
    cancel: 'Cancel',
  },
  pl: {
    shareTitle: 'Udostępnij drugiemu rodzicowi',
    shareHint: 'Wygeneruj 6-znakowy kod zaproszenia, aby wspólnie prowadzić wpisy.',
    generateCode: 'Utwórz kod zaproszenia',
    generating: 'Tworzenie kodu…',
    newCode: 'Nowy kod',
    copy: 'Kopiuj',
    copied: 'Skopiowano',
    validFor24h: 'Ważny 24 godz. · jednorazowy',
    coParentCount: (n) => (n === 1 ? '1 połączony rodzic' : `${n} połączonych rodziców`),
    createError: 'Nie udało się utworzyć kodu zaproszenia. Spróbuj ponownie.',
    sharedSectionTitle: 'Udostępnione Tobie',
    sharedBadge: 'Wspólne',
    unlink: 'Odłącz',
    unlinkConfirm: 'Usunąć ten udostępniony profil dziecka z Twojej listy?',
    joinTitle: 'Dołącz za pomocą kodu zaproszenia',
    joinDesc: 'Masz 6-znakowy kod od partnera? Wpisz go poniżej, aby połączyć profile.',
    codeLabel: 'Kod zaproszenia',
    codePlaceholder: 'np. K7M4XP',
    joinBtn: 'Połącz profil',
    joining: 'Łączenie…',
    joinSuccess: (name) =>
      name ? `Połączono z profilem ${name}!` : 'Połączono z profilem dziecka!',
    errors: {
      'invalid-code': 'Kod zaproszenia musi mieć 6 znaków (litery i cyfry).',
      'not-found': 'Nie znaleziono kodu zaproszenia. Sprawdź wpisane znaki.',
      expired: 'Ten kod zaproszenia wygasł. Poproś o nowy kod.',
      'already-used': 'Ten kod zaproszenia został już użyty.',
      'own-invite': 'Nie możesz użyć własnego kodu zaproszenia.',
      generic: 'Nie udało się połączyć. Sprawdź kod i spróbuj ponownie.',
    },
    cancel: 'Anuluj',
  },
};

export default function BabyProfile() {
  return (
    <AuthGate>
      <BabyProfileInner />
    </AuthGate>
  );
}

function BabyProfileInner() {
  const { user } = useAuth();
  const { babies, loading } = useBabies();
  const { sharedLinks } = useSharedLinks();
  const { t, lang } = useI18n();
  const bp = t.babyProfile;
  const cp = COPARENT_COPY[lang] || COPARENT_COPY.is;

  const [editing, setEditing] = useState(null);

  if (loading) return null;

  const handleUnlink = async (link) => {
    if (!confirm(cp.unlinkConfirm)) return;
    try {
      await removeSharedLink(user.uid, link.babyId || link.id);
    } catch {
      // Ignore unlink errors silently
    }
  };

  return (
    <div style={{ maxWidth: 580, margin: '0 auto', padding: 'clamp(1.75rem, 5vw, 3rem) 1.25rem' }}>
      <h1
        style={{
          fontSize: 'var(--text-heading)',
          color: 'var(--text-primary)',
          marginBottom: 20,
          fontFamily: 'var(--font-sans)',
        }}
      >
        {bp.title}
      </h1>

      {babies.length === 0 && !editing && (
        <div
          style={{
            textAlign: 'center',
            padding: '2.75rem 1.25rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: 'var(--warm-soft)',
              color: 'var(--warm-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <Baby size={28} />
          </div>
          <p style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: 4 }}>
            {bp.noBabies}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 20 }}>
            {bp.addFirst}
          </p>
          <button
            type="button"
            onClick={() => setEditing({ name: '', dateOfBirth: '' })}
            className="lulla-btn-primary"
            style={{ padding: '0.7rem 1.4rem', fontSize: 'var(--text-sm)' }}
          >
            {bp.addTitle}
          </button>
        </div>
      )}

      {babies.map((b) => (
        <BabyCard
          key={b.id}
          baby={b}
          userId={user.uid}
          editLabel={bp.editTitle}
          cp={cp}
          onEdit={() => setEditing({ ...b })}
        />
      ))}

      {babies.length > 0 && !editing && (
        <button
          type="button"
          onClick={() => setEditing({ name: '', dateOfBirth: '' })}
          className="lulla-btn-primary"
          style={{ padding: '0.7rem 1.4rem', fontSize: 'var(--text-sm)', marginTop: 6 }}
        >
          {bp.addAnother}
        </button>
      )}

      {editing && (
        <BabyForm
          initial={editing}
          userId={user.uid}
          labels={bp}
          cancelLabel={cp.cancel}
          onDone={() => setEditing(null)}
        />
      )}

      {sharedLinks.length > 0 && (
        <section style={{ marginTop: 28 }}>
          <h2
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Users size={15} />
            {cp.sharedSectionTitle}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {sharedLinks.map((link) => (
              <div
                key={link.id}
                style={{
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1rem 1.25rem',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span
                    style={{
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      fontSize: '1rem',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {link.babyName || '—'}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--accent-primary)',
                      background: 'var(--accent-soft)',
                      padding: '2px 8px',
                      borderRadius: 999,
                      flexShrink: 0,
                    }}
                  >
                    {cp.sharedBadge}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleUnlink(link)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 500,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 6px',
                  }}
                >
                  <Trash2 size={14} />
                  {cp.unlink}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <JoinWithCodeCard userId={user.uid} cp={cp} />
    </div>
  );
}

function BabyCard({ baby, userId, editLabel, cp, onEdit }) {
  const [inviteCode, setInviteCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const coParentCount = Array.isArray(baby.memberUids) ? baby.memberUids.length : 0;

  const handleGenerate = async () => {
    setBusy(true);
    setError('');
    setCopied(false);
    try {
      const code = await createInviteCode(userId, baby.id, baby.name);
      setInviteCode(code);
    } catch {
      setError(cp.createError);
    } finally {
      setBusy(false);
    }
  };

  const handleCopy = async () => {
    if (!inviteCode) return;
    try {
      await navigator.clipboard.writeText(inviteCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = inviteCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div
      style={{
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border)',
        marginBottom: 14,
        overflow: 'hidden',
      }}
    >
      {/* Baby header row */}
      <div
        style={{
          padding: '1.15rem 1.35rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontWeight: 700,
              color: 'var(--text-primary)',
              fontSize: '1.08rem',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <span>{baby.name}</span>
            {coParentCount > 0 && (
              <span
                className="tabular-nums"
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--accent-primary)',
                  background: 'var(--accent-soft)',
                  padding: '2px 8px',
                  borderRadius: 999,
                }}
              >
                {cp.coParentCount(coParentCount)}
              </span>
            )}
          </div>
          {baby.dateOfBirth && (
            <div
              className="tabular-nums"
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-sm)',
                marginTop: 2,
              }}
            >
              {baby.dateOfBirth}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onEdit}
          style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: 'var(--text-sm)',
            padding: '6px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            flexShrink: 0,
          }}
        >
          <Pencil size={14} />
          {editLabel}
        </button>
      </div>

      {/* Share with co-parent footer */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-subtle)',
          padding: '0.95rem 1.35rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <UserPlus size={15} color="var(--accent-primary)" />
              {cp.shareTitle}
            </div>
            {!inviteCode && (
              <p
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                  marginTop: 2,
                }}
              >
                {cp.shareHint}
              </p>
            )}
          </div>

          {!inviteCode && (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={busy}
              style={{
                background: 'var(--bg-secondary)',
                color: 'var(--accent-primary)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '7px 14px',
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                cursor: busy ? 'wait' : 'pointer',
                fontFamily: 'var(--font-sans)',
                flexShrink: 0,
              }}
            >
              {busy ? cp.generating : cp.generateCode}
            </button>
          )}
        </div>

        {inviteCode && (
          <div
            style={{
              marginTop: 10,
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div
                className="tabular-nums"
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-sans)',
                  lineHeight: 1.2,
                }}
              >
                {inviteCode}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                {cp.validFor24h}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  background: copied ? 'var(--accent-soft)' : 'var(--accent-primary)',
                  color: copied ? 'var(--accent-primary)' : 'var(--btn-text)',
                  border: copied ? '1px solid var(--accent-primary)' : '1px solid transparent',
                  borderRadius: 'var(--radius-sm)',
                  padding: '7px 13px',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? cp.copied : cp.copy}
              </button>

              <button
                type="button"
                onClick={handleGenerate}
                disabled={busy}
                title={cp.newCode}
                aria-label={cp.newCode}
                style={{
                  background: 'transparent',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '7px 9px',
                  cursor: busy ? 'wait' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <RefreshCw size={15} />
              </button>
            </div>
          </div>
        )}

        {error && (
          <p
            role="alert"
            style={{
              marginTop: 8,
              fontSize: '0.82rem',
              color: 'var(--warm-accent)',
              fontWeight: 500,
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function JoinWithCodeCard({ userId, cp }) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleInputChange = (e) => {
    const cleaned = normalizeInviteCode(e.target.value).slice(0, 6);
    setCode(cleaned);
    if (status.type) setStatus({ type: null, message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus({ type: null, message: '' });

    try {
      const result = await redeemInviteCode(userId, code);
      setCode('');
      setStatus({
        type: 'success',
        message: cp.joinSuccess(result.babyName),
      });
    } catch (err) {
      const msg = cp.errors[err?.code] || cp.errors.generic;
      setStatus({ type: 'error', message: msg });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      style={{
        marginTop: 32,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.4rem 1.35rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <Link2 size={18} color="var(--accent-primary)" />
        <h2
          style={{
            fontSize: '1.05rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {cp.joinTitle}
        </h2>
      </div>
      <p
        style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-secondary)',
          marginBottom: 16,
        }}
      >
        {cp.joinDesc}
      </p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="lulla-invite-code" style={labelStyle}>
          {cp.codeLabel}
        </label>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            id="lulla-invite-code"
            type="text"
            value={code}
            onChange={handleInputChange}
            placeholder={cp.codePlaceholder}
            maxLength={6}
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            className="tabular-nums"
            style={{
              ...inputStyle,
              flex: '1 1 180px',
              letterSpacing: code ? '0.2em' : 'normal',
              fontWeight: code ? 700 : 400,
              textTransform: 'uppercase',
            }}
          />
          <button
            type="submit"
            disabled={busy || code.length < 6}
            className="lulla-btn-primary"
            style={{
              padding: '0.65rem 1.35rem',
              fontSize: 'var(--text-sm)',
              borderRadius: 'var(--radius-md)',
              opacity: busy || code.length < 6 ? 0.55 : 1,
              cursor: busy || code.length < 6 ? 'not-allowed' : 'pointer',
            }}
          >
            {busy ? cp.joining : cp.joinBtn}
          </button>
        </div>

        {status.message && (
          <p
            role={status.type === 'error' ? 'alert' : 'status'}
            style={{
              marginTop: 12,
              padding: '0.6rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              background: status.type === 'error' ? 'var(--warm-soft)' : 'var(--accent-soft)',
              color: status.type === 'error' ? 'var(--warm-accent)' : 'var(--accent-primary)',
            }}
          >
            {status.message}
          </p>
        )}
      </form>
    </section>
  );
}

function BabyForm({ initial, userId, labels, cancelLabel, onDone }) {
  const [name, setName] = useState(initial.name || '');
  const [dob, setDob] = useState(initial.dateOfBirth || '');
  const [busy, setBusy] = useState(false);
  const isEdit = !!initial.id;

  const handleSave = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (isEdit) {
        await updateDoc(doc(db, 'users', userId, 'babies', initial.id), {
          name: name.trim(),
          dateOfBirth: dob,
        });
      } else {
        const ref = await addDoc(collection(db, 'users', userId, 'babies'), {
          name: name.trim(),
          dateOfBirth: dob,
          createdAt: serverTimestamp(),
        });
        await updateDoc(doc(db, 'users', userId), { activeBabyId: ref.id });
      }
      onDone();
    } catch {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(labels.deleteConfirm)) return;
    setBusy(true);
    await deleteDoc(doc(db, 'users', userId, 'babies', initial.id));
    onDone();
  };

  return (
    <form
      onSubmit={handleSave}
      style={{
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.4rem 1.35rem',
        border: '1px solid var(--border)',
        marginTop: 16,
      }}
    >
      <div style={{ marginBottom: 14 }}>
        <label style={labelStyle}>{labels.nameLabel}</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder={labels.namePlaceholder}
          style={inputStyle}
        />
      </div>
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>{labels.dobLabel}</label>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="tabular-nums"
          style={inputStyle}
        />
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          type="submit"
          disabled={busy}
          className="lulla-btn-primary"
          style={{
            padding: '0.65rem 1.35rem',
            fontSize: 'var(--text-sm)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          {busy ? labels.saving : labels.save}
        </button>
        <button
          type="button"
          onClick={onDone}
          style={secondaryBtn}
        >
          {cancelLabel}
        </button>
        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={busy}
            style={{
              ...secondaryBtn,
              color: 'var(--warm-accent)',
              background: 'var(--warm-soft)',
              borderColor: 'transparent',
              marginLeft: 'auto',
            }}
          >
            {labels.delete}
          </button>
        )}
      </div>
    </form>
  );
}

const secondaryBtn = {
  padding: '0.65rem 1.1rem',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
  background: 'transparent',
  color: 'var(--text-secondary)',
  fontWeight: 600,
  fontSize: 'var(--text-sm)',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.78rem',
  fontWeight: 700,
  color: 'var(--text-secondary)',
  marginBottom: 6,
  fontFamily: 'var(--font-sans)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
  background: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  fontSize: 'var(--text-body)',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  boxSizing: 'border-box',
};
