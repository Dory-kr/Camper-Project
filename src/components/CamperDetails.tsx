'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { FiArrowLeft } from 'react-icons/fi';
import { BsMap } from 'react-icons/bs';
import { FaStar } from 'react-icons/fa';
import { fetchCamper, fetchReviews } from '@/lib/api';
import { formDetail, formatPrice } from '@/lib/labels';
import BookingForm from './BookingForm';
import Features from './Features';
import Gallery from './Gallery';
import Loader from './Loader';
import { Stars } from './Rating';

export default function CamperDetails({ camperId }: { camperId: string }) {
  const { data: camper, isLoading, isError } = useQuery({
    queryKey: ['camper', camperId],
    queryFn: () => fetchCamper(camperId),
  });
  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', camperId],
    queryFn: () => fetchReviews(camperId),
  });

  if (isLoading) return <Loader />;
  if (isError || !camper) {
    return <p className="container message message--error">Camper not found.</p>;
  }

  const gallery = [...(camper.gallery ?? [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const specs: [string, string][] = [
    ['Form', formDetail(camper.form)],
    ['Length', camper.length],
    ['Width', camper.width],
    ['Height', camper.height],
    ['Tank', camper.tank],
    ['Consumption', camper.consumption],
  ];

  return (
    <article className="container details">
      <Link href="/catalog" className="back">
        <FiArrowLeft /> Back
      </Link>
      <div className="details__top">
        <Gallery images={gallery} alt={camper.name} />
        <div className="details__info">
          <section className="panel">
            <h1 className="panel__title">{camper.name}</h1>
            <p className="meta">
              <button
                type="button"
                className="meta__rating"
                title="Go to reviews"
                onClick={() =>
                  document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              >
                <FaStar className="star star--on" />
                {camper.rating}({camper.totalReviews ?? reviews.length} Reviews)
              </button>
              <span>
                <BsMap />
                {camper.location}
              </span>
            </p>
            <p className="details__price">{formatPrice(camper.price)}</p>
            <p className="details__desc">{camper.description}</p>
          </section>

          <section className="panel">
            <h2 className="panel__title">Vehicle details</h2>
            <Features camper={camper} />
            <dl className="specs">
              {specs.map(([k, v]) => (
                <div key={k} className="specs__row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <div className="details__bottom">
        <section id="reviews" className="reviews-section">
          <h2 className="section-title">Reviews</h2>
          <ul className="reviews">
            {reviews.map((r, i) => (
              <li key={r.id ?? r.reviewer_name + i} className="review">
                <div className="review__head">
                  <span className="review__avatar">{r.reviewer_name.charAt(0)}</span>
                  <div>
                    <p className="review__name">{r.reviewer_name}</p>
                    <Stars value={r.reviewer_rating} />
                  </div>
                </div>
                <p className="review__text">{r.comment}</p>
              </li>
            ))}
          </ul>
        </section>
        <BookingForm camperId={camper.id} />
      </div>
    </article>
  );
}