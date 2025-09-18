'use client';

import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { fetchClientLogos } from '../lib/api';

// ✅ Swiper styles
import 'swiper/css';

const ClientLogo = () => {
  const [logos, setLogos] = useState<string[]>([]);

  useEffect(() => {
    async function loadLogos() {
      try {
        const data = await fetchClientLogos();
        setLogos(data);
      } catch (error) {
        console.error('Failed to load client logos:', error);
      }
    }
    loadLogos();
  }, []);

  // ✅ Ensure logos repeat if too few
  const repeatedLogos =
    logos.length > 0 ? [...Array(20)].flatMap(() => logos) : [];

  return (
    <div dir="ltr" className="w-full bg-white py-6">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0} // ❌ no space between logos
        slidesPerView={2}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 }
        }}
        loop={true} // ✅ infinite loop
      >
        {repeatedLogos.map((logo, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={logo}
              alt={`client-${idx}`}
              className="object-contain h-16 w-full"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ClientLogo;
