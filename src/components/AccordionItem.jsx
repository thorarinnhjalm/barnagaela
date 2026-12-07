import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AccordionItem({ title, body, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1.15rem 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '1rem',
        }}
        aria-expanded={open}
      >
        <span style={{
          fontWeight: 600,
          fontSize: 'var(--text-body)',
          color: 'var(--text-primary)',
          lineHeight: 1.4,
        }}>
          {title}
        </span>
        <ChevronDown
          size={18}
          style={{
            color: 'var(--accent-primary)',
            flexShrink: 0,
            transition: 'transform 200ms var(--ease-out)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      <div className={`accordion-body ${open ? 'open' : ''}`}>
        <div>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 1.7,
            paddingBottom: '1.25rem',
            maxWidth: '62ch',
          }}>
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
