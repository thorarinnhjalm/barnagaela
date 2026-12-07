import { useState, useEffect } from 'react';
import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  arrayUnion,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { useAuth } from './AuthContext';

// 32 unambiguous uppercase alphanumeric characters (excludes 0, O, 1, I)
const INVITE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const INVITE_LENGTH = 6;
const INVITE_TTL_MS = 24 * 60 * 60 * 1000;

function generateCode(length = INVITE_LENGTH) {
  const chars = [];
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < length; i += 1) {
      chars.push(INVITE_ALPHABET[bytes[i] % INVITE_ALPHABET.length]);
    }
  } else {
    for (let i = 0; i < length; i += 1) {
      chars.push(INVITE_ALPHABET[Math.floor(Math.random() * INVITE_ALPHABET.length)]);
    }
  }
  return chars.join('');
}

export function normalizeInviteCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

function createInviteError(code, message) {
  const err = new Error(message);
  err.code = code;
  return err;
}

/**
 * Generates a 6-character uppercase invite code (avoiding 0/O/1/I ambiguity),
 * stores it at `invites/{code}` with a 24-hour expiry, and returns the code.
 */
export async function createInviteCode(ownerUid, babyId, babyName = '') {
  if (!ownerUid || !babyId) {
    throw createInviteError('invalid-args', 'Missing ownerUid or babyId');
  }

  const code = generateCode(INVITE_LENGTH);
  const inviteRef = doc(db, 'invites', code);

  await setDoc(inviteRef, {
    ownerUid,
    babyId,
    babyName: babyName || '',
    createdAt: serverTimestamp(),
    expiresAt: Date.now() + INVITE_TTL_MS,
  });

  return code;
}

/**
 * Redeems a 6-character invite code for `currentUid`:
 * 1. Validates existence, unused state, and expiry on `invites/{code}`.
 * 2. Adds `currentUid` to `users/{ownerUid}/babies/{babyId}.memberUids`.
 * 3. Writes pointer doc at `users/{currentUid}/sharedLinks/{babyId}`.
 * 4. Deletes (or marks used) the invite document.
 */
export async function redeemInviteCode(currentUid, code) {
  if (!currentUid) {
    throw createInviteError('unauthenticated', 'User must be signed in');
  }

  const normalizedCode = normalizeInviteCode(code);
  if (normalizedCode.length !== INVITE_LENGTH) {
    throw createInviteError('invalid-code', 'Invite code must be 6 characters');
  }

  const inviteRef = doc(db, 'invites', normalizedCode);
  const inviteSnap = await getDoc(inviteRef);

  if (!inviteSnap.exists()) {
    throw createInviteError('not-found', 'Invite code not found');
  }

  const data = inviteSnap.data();

  if (data.used) {
    throw createInviteError('already-used', 'Invite code has already been used');
  }

  if (typeof data.expiresAt === 'number' && Date.now() > data.expiresAt) {
    throw createInviteError('expired', 'Invite code has expired');
  }

  if (data.ownerUid === currentUid) {
    throw createInviteError('own-invite', 'Cannot redeem your own invite code');
  }

  const { ownerUid, babyId, babyName = '' } = data;
  if (!ownerUid || !babyId) {
    throw createInviteError('invalid-invite', 'Invite data is incomplete');
  }

  const babyRef = doc(db, 'users', ownerUid, 'babies', babyId);
  await updateDoc(babyRef, {
    memberUids: arrayUnion(currentUid),
  });

  const linkRef = doc(db, 'users', currentUid, 'sharedLinks', babyId);
  await setDoc(linkRef, {
    ownerUid,
    babyId,
    babyName,
    joinedAt: serverTimestamp(),
  });

  try {
    await deleteDoc(inviteRef);
  } catch {
    try {
      await updateDoc(inviteRef, {
        used: true,
        usedBy: currentUid,
        usedAt: serverTimestamp(),
      });
    } catch {
      // Ignore cleanup errors if invite rules restrict deletion/updates
    }
  }

  return { ownerUid, babyId, babyName };
}

/**
 * Removes a co-parent's local shared link pointer.
 */
export async function removeSharedLink(currentUid, babyId) {
  if (!currentUid || !babyId) return;
  await deleteDoc(doc(db, 'users', currentUid, 'sharedLinks', babyId));
}

/**
 * Real-time listener on `users/{user.uid}/sharedLinks` with resilient error handling.
 */
export function useSharedLinks() {
  const { user } = useAuth();
  const [sharedLinks, setSharedLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      setSharedLinks([]);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const colRef = collection(db, 'users', user.uid, 'sharedLinks');
    return onSnapshot(
      colRef,
      (snap) => {
        const items = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => {
            const aMs = a.joinedAt?.toMillis?.() ?? 0;
            const bMs = b.joinedAt?.toMillis?.() ?? 0;
            return bMs - aMs;
          });
        setSharedLinks(items);
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );
  }, [user]);

  return { sharedLinks, loading, error };
}
