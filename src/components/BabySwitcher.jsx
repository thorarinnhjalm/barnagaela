import { useActiveBaby } from '../data/useTrackerData';

export default function BabySwitcher() {
  const { activeBaby, babies, switchBaby } = useActiveBaby();

  if (babies.length <= 1) return null;

  return (
    <div className="lulla-segmented" role="tablist" aria-label="Baby switcher">
      {babies.map(b => {
        const isSelected = b.id === activeBaby?.id;
        return (
          <button
            key={b.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => switchBaby(b.id)}
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {b.name}
          </button>
        );
      })}
    </div>
  );
}
