'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/thumbs';
import type { GalleryImage } from '@/lib/types';

export default function Gallery({ images, alt }: { images: GalleryImage[]; alt: string }) {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);
  if (!images.length) return null;

  return (
    <div className="gallery">
      <Swiper
        modules={[FreeMode, Thumbs]}
        spaceBetween={10}
        thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
        className="gallery__main"
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.original + i}>
            <img src={img.original} alt={`${alt} ${i + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
      <Swiper
        modules={[FreeMode, Thumbs]}
        onSwiper={setThumbs}
        spaceBetween={32}
        slidesPerView={4}
        freeMode
        watchSlidesProgress
        className="gallery__thumbs"
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.thumb + i}>
            <img src={img.thumb} alt={`${alt} thumbnail ${i + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}