import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useActiveBaby } from './useTrackerData';

const STORAGE_KEY = 'lulla_baby_age';
export const AGE_KEYS = ['all', '0-3', '3-6', '6-12', '12-24'];

function readStoredAge() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && AGE_KEYS.includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function computeAgeMonths(dateOfBirth) {
  if (!dateOfBirth) return null;
  let birth;
  if (typeof dateOfBirth === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    const [y, m, d] = dateOfBirth.split('-').map(Number);
    birth = new Date(y, m - 1, d);
  } else {
    birth = new Date(dateOfBirth);
  }
  if (Number.isNaN(birth.getTime())) return null;

  const now = new Date();
  const months =
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth()) +
    (now.getDate() < birth.getDate() ? -1 : 0);

  return Math.max(0, months);
}

function bucketFromMonths(months) {
  if (months === null || months === undefined) return null;
  if (months < 3) return '0-3';
  if (months < 6) return '3-6';
  if (months < 12) return '6-12';
  if (months <= 24) return '12-24';
  return 'all';
}

const BabyAgeContext = createContext({
  age: 'all',
  setAge: () => {},
  ageMonths: null,
  autoDetected: false,
});

export function BabyAgeProvider({ children }) {
  const { activeBaby } = useActiveBaby();
  const [manualAge, setManualAge] = useState(readStoredAge);

  const ageMonths = useMemo(
    () => computeAgeMonths(activeBaby?.dateOfBirth),
    [activeBaby?.dateOfBirth]
  );

  const detectedBucket = useMemo(() => bucketFromMonths(ageMonths), [ageMonths]);

  const setAge = useCallback((nextAge) => {
    const valid = AGE_KEYS.includes(nextAge) ? nextAge : 'all';
    setManualAge(valid);
    try {
      localStorage.setItem(STORAGE_KEY, valid);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, []);

  const autoDetected = !manualAge && Boolean(detectedBucket);
  const age = manualAge || detectedBucket || 'all';

  const value = useMemo(
    () => ({ age, setAge, ageMonths, autoDetected }),
    [age, setAge, ageMonths, autoDetected]
  );

  return (
    <BabyAgeContext.Provider value={value}>
      {children}
    </BabyAgeContext.Provider>
  );
}

export function useBabyAge() {
  return useContext(BabyAgeContext);
}
