import { useTranslation } from "react-i18next";
import { FaBolt, FaNetworkWired, FaFireExtinguisher, FaLightbulb, FaFaucet } from "react-icons/fa";
import CustomSection from "../components/CustomSection";
import Card from "../components/Card";
import Paragraph from "../components/Paragraph";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

export default function OMTechnicalServices() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

 const services = [
  {
    icon: <FaBolt size={40} className="mx-auto mb-4 text-deepBlueOne filter grayscale hover:grayscale-0 transition" />,
    title: t("technicalServices.electromechanicalSystems.heading"),
    desc: t("technicalServices.electromechanicalSystems.desc"),
  },
  {
    icon: <FaNetworkWired size={40} className="mx-auto mb-4 text-deepBlueOne filter grayscale hover:grayscale-0 transition" />,
    title: t("technicalServices.dataAndLowVoltage.heading"),
    desc: t("technicalServices.dataAndLowVoltage.desc"),
  },
  {
    icon: <FaFireExtinguisher size={40} className="mx-auto mb-4 text-deepBlueOne filter grayscale hover:grayscale-0 transition" />,
    title: t("technicalServices.fireAndSecurity.heading"),
    desc: t("technicalServices.fireAndSecurity.desc"),
  },
  {
    icon: <FaLightbulb size={40} className="mx-auto mb-4 text-deepBlueOne filter grayscale hover:grayscale-0 transition" />,
    title: t("technicalServices.lightingElectricity.heading"),
    desc: t("technicalServices.lightingElectricity.desc"),
  },
  {
    icon: <FaFaucet size={40} className="mx-auto mb-4 text-deepBlueOne filter grayscale hover:grayscale-0 transition" />,
    title: t("technicalServices.plumbing.heading"),
    desc: t("technicalServices.plumbing.desc"),
  },
];

  return (
    <CustomSection className="border-b border-gray-200 max-w-screen-xl mx-auto">
      <div>
        <div className="relative">
 <Swiper
  modules={[Navigation, Pagination, Autoplay]}
  spaceBetween={20}
  slidesPerView={1}
  navigation={{
    nextEl: ".custom-next",
    prevEl: ".custom-prev",
  }}
  autoplay={{ delay: 3000 }}
  breakpoints={{
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
>
  {services.map((service, idx) => (
    <SwiperSlide key={idx}>
      <Card
        icon={service.icon}
        title={service.title}
        description={service.desc}
      />
    </SwiperSlide>
  ))}
</Swiper>


  {/* Custom Buttons OUTSIDE Swiper */}
  <div dir="ltr" className="custom-prev text-4xl absolute -left-4 md:-left-12 top-1/2  -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center cursor-pointer hover:bg-primary transition">
    <HiChevronLeft />
  </div>
  <div dir="ltr" className="custom-next text-4xl absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center cursor-pointer hover:bg-primary transition">
    <HiChevronRight />
  </div>


  
  
</div>



        <Paragraph className="text-center pt-15">
          We Provide Dozens of Services for Customers Development! View All Services
        </Paragraph>
      </div>
    </CustomSection>
  );
}
