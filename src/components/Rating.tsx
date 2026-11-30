import { FaStar } from 'react-icons/fa';

export function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`Rating ${value} of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <FaStar key={n} className={n <= Math.round(value) ? 'star star--on' : 'star'} />
      ))}
    </span>
  );
}