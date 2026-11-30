import { FiX } from 'react-icons/fi';

interface Props {
  onClear: () => void;
}

export default function EmptyState({ onClear }: Props) {
  return (
    <div className="empty">
      <svg className="empty__art" viewBox="0 0 460 260" fill="none" stroke="#829B91" strokeWidth="2" aria-hidden="true">
        <path d="M60 60l50-30 40 25 45-35 50 40" stroke="#B8C4BE" />
        <path d="M30 210c-12-30-12-60 6-90 8-14 14-14 22 0 18 30 18 60 6 90z" />
        <rect x="110" y="110" width="220" height="110" rx="22" />
        <path d="M330 130l40 14c10 4 16 12 16 24v38H330z" />
        <rect x="130" y="130" width="40" height="30" rx="4" />
        <rect x="185" y="130" width="40" height="30" rx="4" />
        <rect x="245" y="130" width="34" height="70" rx="4" />
        <circle cx="150" cy="226" r="14" fill="#fff" />
        <circle cx="350" cy="226" r="14" fill="#fff" />
        <path d="M60 238h280" stroke="#B8C4BE" />
        <circle cx="400" cy="180" r="40" fill="#829B91" stroke="none" />
        <circle cx="397" cy="177" r="14" stroke="#fff" strokeWidth="5" />
        <path d="M408 188l12 12" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <h2 className="empty__title">No campers found</h2>
      <p className="empty__text">
        We couldn&apos;t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>
      <div className="empty__actions">
        <button type="button" className="btn btn--outline" onClick={onClear}>
          <FiX /> Clear filters
        </button>
        <button type="button" className="btn btn--primary" onClick={onClear}>
          View all campers
        </button>
      </div>
    </div>
  );
}