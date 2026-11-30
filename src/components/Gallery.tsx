'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Keyboard, Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import type { GalleryImage } from '@/lib/types';

export default function Gallery({ images, alt }: { images: GalleryImage[]; alt: string }) {
  const [main, setMain] = useState<SwiperType | null>(null);
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  if (!images.length) return null;

  return (
    <div className="gallery">
      <Swiper
        modules={[Navigation, Keyboard]}
        navigation
        keyboard={{ enabled: true }}
        slidesPerView={1}
        spaceBetween={10}
        grabCursor
        allowTouchMove
        simulateTouch
        threshold={5}
        onSwiper={setMain}
        onSlideChange={(s) => {
          setActive(s.activeIndex);
          // Мініатюри підлаштовуються, щоб активна завжди була видимою
          thumbs?.slideTo(Math.max(0, s.activeIndex - 3));
        }}
        className="gallery__main"
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.original + i}>
            <img src={img.original} alt={`${alt} ${i + 1}`} draggable={false} />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        modules={[FreeMode]}
        onSwiper={setThumbs}
        spaceBetween={32}
        slidesPerView={4}
        freeMode
        className="gallery__thumbs"
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.thumb + i}>
            <button
              type="button"
              className={i === active ? 'thumb thumb--active' : 'thumb'}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => main?.slideTo(i)}
            >
              <img src={img.thumb} alt={`${alt} thumbnail ${i + 1}`} draggable={false} />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}