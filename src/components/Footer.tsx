import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { useSettings } from "../context/SettingsContext";
import CustomSection from "../components/CustomSection";
import Paragraph from "../components/Paragraph";
import CustomImage from "../components/CustomImage";
import SocialMedia from "./SocialMedia";

export default function Footer() {
  const { t } = useTranslation();
  const { settings, loading } = useSettings();

  if (loading || !settings) return null;

  return (
<CustomSection className="bg-primary">
  <footer className="max-w-screen-xl mx-auto px-4">
    <div className="grid grid-cols-1 gap-10 text-light-blue md:grid-cols-[40%_20%_40%]">
      {/* Left - Logo & Description */}
      <div className="text-center md:text-start">
        <div className="p-3 bg-white inline-block">
          <CustomImage
            src="/assets/images/joodfm-logo.png"
            alt="JoodFM"
          />
        </div>
        <Paragraph className="md:w-[80%] text-center md:text-start pt-4">
          {t("footer.footerDesc")}
        </Paragraph>
      </div>

      {/* Middle - Quick Links */}
      <div className="text-center md:text-start">
        <h6 className="footer-heading font-semibold">
          {t("footer.quickLinksHeading")}
        </h6>
        <ul className="space-y-3">
          <li>
            <a href="/" className="footer-nav-link">
              {t("footer.home")}
            </a>
          </li>
          <li>
            <a href="/about" className="footer-nav-link">
              {t("footer.aboutUs")}
            </a>
          </li>
          <li>
            <a href="/services" className="footer-nav-link">
              {t("footer.services")}
            </a>
          </li>
          <li>
            <a href="/contact" className="footer-nav-link">
              {t("footer.contactUs")}
            </a>
          </li>
        </ul>
      </div>

      {/* Right - Contact */}
      <div className="text-center md:text-start">
        <h6 className="footer-heading font-semibold">
          {t("footer.contactHeading")}
        </h6>

        <p className="leading-6 md:w-[70%] flex flex-col sm:flex-row sm:items-start justify-center sm:justify-start gap-2 w-full sm:w-auto text-center sm:text-left mt-5">
  <FaMapMarkerAlt className="text-3xl rtl:ml-3 ltr:mr-3" />
  <span>{t("footer.address")}</span>
</p>


        <p className="leading-6 md:w-[70%] flex flex-col sm:flex-row sm:items-start justify-center sm:justify-start gap-2 w-full sm:w-auto text-center sm:text-left mt-5">
          <FaPhoneAlt className="rtl:ml-3 ltr:mr-3" />
          {t("footer.call")} : {settings.phone || "+966 920009622"}
        </p>

        <p className="leading-6 md:w-[70%] flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-2 w-full sm:w-auto text-center sm:text-left mt-5">
          <FaEnvelope className="rtl:ml-3 ltr:mr-3" />
          {t("footer.mail")} : {settings.email || "info@joodfm.com"}
        </p>

        {/* Social Media Icons */}
        <SocialMedia settings={settings} />
      </div>
    </div>

    <p className="text-center text-sm mt-10 border-t border-b-blue-200 text-white pt-6">
      © {new Date().getFullYear()} JoodFM. {t("rights")}
    </p>
  </footer>
</CustomSection>

  );
}
