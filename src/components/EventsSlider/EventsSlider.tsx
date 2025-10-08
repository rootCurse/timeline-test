import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import './EventsSlider.scss'

export default function EventsSlider({ segments, activeIdx }: any) {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const swiperRef = useRef<any>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (swiperRef.current && prevRef.current && nextRef.current) {
      const swiper = swiperRef.current;
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, [activeIdx]); 

  return (
    <div className="events-slider">
      <Swiper
        spaceBetween={80}
        slidesPerView={3}
        key={activeIdx}
        modules={[Navigation]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        onAfterInit={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
      >
        {segments[activeIdx]?.events.map((ev: any, idx: number) => (
          <SwiperSlide key={idx}>
            <div className="event-card">
              <h4 className="event-card-title">{ev.year}</h4>
              <p className="event-card-description">{ev.text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <button ref={prevRef} className="swiper-button prev" disabled={isBeginning}>
        ‹
      </button>
      <button ref={nextRef} className="swiper-button next" disabled={isEnd}>
        ›
      </button>
    </div>
  );
}