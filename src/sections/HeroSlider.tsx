import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";


import { fetchSlides } from "../lib/api";
import { useEffect, useState } from "react";

interface Slide {
  ar_title?: string;
  en_title?: string;
  ar_sub_title?: string;
  en_sub_title?: string;
  image?: string;
  link?: string;
}

export default function HeroSlider() {
  const { i18n } = useTranslation();
  const [slides, setSlides] = useState<Slide[]>([]);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    async function loadSlides() {
      try {
        const data = await fetchSlides();
        setSlides((data as Slide[]) || []);
      } catch (error) {
        console.error("Error loading slides:", error);
        setSlides([]);
      }
    }
    loadSlides();
  }, []);

  if (!slides.length) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div dir="ltr" className="relative w-full h-screen">
      <Swiper
        modules={[Navigation, Autoplay]} 
        autoplay={{ delay: 5000 }}
        loop={true}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        className="h-full"
        onSlideChange={() => setAnimKey((prev) => prev + 1)}
      >
        {slides.map((slide, index) => {
          const title =
            i18n.language === "ar" ? slide.ar_title : slide.en_title;
          const description =
            i18n.language === "ar" ? slide.ar_sub_title : slide.en_sub_title;

          return (
            <SwiperSlide key={index}>
              <div
                className="w-full h-full bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div
                  className={`bg-black/50 w-full h-full flex flex-col justify-center px-6 pt-40 md:px-30 ${
                    i18n.language === "ar" ? "text-right" : "text-left"
                  }`}
                  dir={i18n.language === "ar" ? "rtl" : "ltr"}
                >
                  <motion.h1
                    key={`h1-${index}-${animKey}`}
                    className="text-white text-4xl md:text-5xl font-bold mb-4"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    {title}
                  </motion.h1>

                  <motion.p
                    key={`p-${index}-${animKey}`}
                    className="text-white text-lg md:text-xl max-w-2xl mb-6"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                  >
                    {description}
                  </motion.p>

                  {slide.link && (
                    <div className="flex gap-4">
                      <motion.a
                        key={`a1-${index}-${animKey}`}
                        href={slide.link}
                        className="bg-secondary text-white px-6 py-3 rounded-lg shadow hover:bg-deepBlueOne transition inline-block"
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.8,
                          ease: "easeIn",
                          delay: 0.6,
                        }}
                      >
                        {i18n.language === "ar"
                          ? "تواصل معنا"
                          : "Contact Us"}
                      </motion.a>

                      <motion.a
                        key={`a2-${index}-${animKey}`}
                        href={slide.link}
                        className="bg-secondary text-white px-6 py-3 rounded-lg shadow hover:bg-deepBlueOne transition inline-block"
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 1,
                          ease: "easeIn",
                          delay: 0.8,
                        }}
                      >
                        {i18n.language === "ar"
                          ? "خدماتنا"
                          : "Our Services"}
                      </motion.a>
                    </div>
                  )}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="custom-prev text-2xl absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center cursor-pointer hover:bg-primary transition">
  <HiChevronLeft />
</div>

<div className="custom-next text-2xl absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center cursor-pointer hover:bg-primary transition">
  <HiChevronRight />
</div>

    </div>
  );
}
