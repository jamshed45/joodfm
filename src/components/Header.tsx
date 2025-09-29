import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi'; // hamburger + close icons

export default function Header() {
  const { t, i18n } = useTranslation();
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    localStorage.setItem('i18nextLng', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  const navLinks = [
    { label: t("headerMenu.home"), href: "/" },
    { label: t("headerMenu.about"), href: "/about-us" },
    {
      label: t("headerMenu.services"),
      href: "/services",
      children: [
        { label: t("headerMenu.servicesDropdown.electricalLighting"), href: "/services/electrical-lighting" },
        { label: t("headerMenu.servicesDropdown.hvac"), href: "/services/hvac" },
        { label: t("headerMenu.servicesDropdown.generator"), href: "/services/generator" },
        { label: t("headerMenu.servicesDropdown.plumbing"), href: "/services/plumbing-water-treatment" },
        { label: t("headerMenu.servicesDropdown.electromechanical"), href: "/services/electromechanical-systems" },
        { label: t("headerMenu.servicesDropdown.fireSecurityCCTV"), href: "/services/fire-security-cctv" },
        { label: t("headerMenu.servicesDropdown.dataCables"), href: "/services/data-low-current-cables" },
      ],
    },
    { label: t("headerMenu.career"), href: "/career" },
    { label: t("headerMenu.partners"), href: "/partners" },
    { label: t("headerMenu.contactUs"), href: "/contact" },
  ];

  // Flag image based on language
  const flagImage = i18n.language === 'ar'
    ? 'assets/images/flag-en.png'
    : 'assets/images/flag-ar.png';

  return (
    <header className="absolute z-10 w-full md:mt-10">
      {/* Top Bar */}
      <div className="jd-header-container bg-primary text-white text-sm px-6 py-3 flex flex-col md:flex-row justify-between items-center gap-2 md:rounded-tl-2xl md:rounded-tr-2xl">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <FaPhoneAlt className="text-xs" />
            <span>920009622</span>
          </div>
          <div className="flex items-center gap-1">
            <FaEnvelope className="text-xs" />
            <span>info@joodfm.com</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <FaInstagram />
          <FaFacebookF />
          <FaWhatsapp />
          <FaLinkedinIn />
        </div>
      </div>

      {/* Navigation */}
      <div className="jd-header-container bg-white px-8 py-6 shadow flex items-center justify-between md:rounded-bl-2xl md:rounded-br-2xl">
        <img src="assets/images/joodfm-logo.png" alt="Jood FM Logo" className="w-32" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-jd-main-nav relative">
          {navLinks.map((link, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(index)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href={link.href}
                className="relative block px-4 py-2 overflow-hidden
                  before:absolute before:left-0 before:bottom-0 before:h-[2px] before:w-0 
                  before:bg-primary before:transition-all before:duration-300
                  hover:before:w-full hover:text-primary"
              >
                {link.label}
              </a>

              {link.children && openDropdown === index && (
                <div className="absolute left-0 top-full mt-0 w-56 bg-white shadow-lg rounded-lg py-0 z-50 overflow-hidden">
                  {link.children.map((child, idx) => (
                    <a
                      key={idx}
                      href={child.href}
                      className="block px-4 py-2 !text-[16px] hover:bg-light-blue hover:text-primary"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Language Switch */}
        <div
          className="w-10 h-10 rounded-full overflow-hidden cursor-pointer"
          onClick={toggleLanguage}
          title="Switch Language"
        >
          <img
            src={flagImage}
            alt="Change Language"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-2">
          {navLinks.map((link, index) => (
            <div key={index} className="border-b border-gray-200">
              <a
                href={link.href}
                className="block py-2 text-gray-700 hover:text-primary"
              >
                {link.label}
              </a>

              {link.children && (
                <div className="pl-4 space-y-1">
                  {link.children.map((child, idx) => (
                    <a
                      key={idx}
                      href={child.href}
                      className="block py-2 text-sm text-gray-600 hover:text-primary"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
