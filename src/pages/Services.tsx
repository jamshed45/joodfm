import SubPageBanner from "../components/SubPageBanner";
import ContactCard from "../components/ContactCard";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();

  return (
    <>
      <SubPageBanner
        image="/assets/images/image.jpg"
        title={t("service.bannerTitle")}
        subtitle={t("service.bannerSubtitle")}
      />
  <div className="min-h-screen bg-gray-50 px-4 py-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🚀 Coming Soon
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            We’re working hard to launch something amazing. Stay tuned!
          </p>
        </div>
      </div>
    </>
  );
};

export default Services;
