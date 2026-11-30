import { BsMap } from 'react-icons/bs';
import { FaStar } from 'react-icons/fa';
import type { CamperListItem } from '@/lib/types';
import { coverUrl, formatPrice } from '@/lib/labels';
import { CardChips } from './Features';

export default function CamperCard({ camper }: { camper: CamperListItem }) {
  const image = coverUrl(camper.coverImage);
  return (
    <li className="card">
      <div className="card__media">
        {image ? (
          <img className="card__image" src={image} alt={camper.name} width={220} height={240} />
        ) : (
          <div className="card__image" />
        )}
      </div>
      <div className="card__body">
        <div className="card__top">
          <h2 className="card__title">{camper.name}</h2>
          <p className="card__price">{formatPrice(camper.price)}</p>
        </div>
        <p className="meta">
          <span>
            <FaStar className="star star--on" />
            {camper.rating}({camper.totalReviews ?? 0} Reviews)
          </span>
          <span>
            <BsMap />
            {camper.location}
          </span>
        </p>
        {camper.description && <p className="card__desc">{camper.description}</p>}
        <CardChips camper={camper} />
        <a
          className="btn btn--primary"
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Show more
        </a>
      </div>
    </li>
  );
}