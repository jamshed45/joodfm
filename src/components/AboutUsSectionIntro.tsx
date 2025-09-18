import { useTranslation } from "react-i18next";
import parse from "html-react-parser";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function AboutUsSectionIntro() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  // Slides لازم تتعرف قبل الدوال
  const slides = [
    {
      title: t("aboutUs.ourMission"),
      content: parse(t("aboutUs.ourMissionDetail")),
    },
    {
      title: t("aboutUs.ourVision"),
      content: parse(t("aboutUs.ourVisionDetail")),
    },
  ];

  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const benefits = t("aboutUs.gains.benefitsList", { returnObjects: true });

  return (
    <section className="py-16 px-4 md:px-10">
      {/* Story + Mission/Vision Carousel */}
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center ${
          isRTL ? "text-right" : "text-left"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        <img
          src="assets/images/philosophy.png"
          alt="Philosophy"
          className="w-full rounded-2xl shadow-card mb-2"
        />

        <div>
          <h2 className="big-heading-1">{t("aboutUs.Title")}</h2>
          {parse(t("aboutUs.Content"))}

          <div className="max-w-3xl mx-auto mt-12 px-6 text-center">
            <div className="border-t border-gray-200 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    {slides[index].title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    {slides[index].content}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-center gap-6 mt-6">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="max-w-7xl mx-auto">
        <section className="py-16 px-4 text-center font-sans">
          <div className="pre-heading-tag">{t("aboutUs.ourPhilosophy")}</div>
          <h2 className="big-heading-1">{t("aboutUs.ourPhilosophyTitle")}</h2>
          <p className="max-w-4xl mx-auto text-lightGray text-base md:text-lg leading-relaxed">
            {parse(t("aboutUs.ourPhilosophyDetail"))}
          </p>
          <hr className="mt-12 border-t border-gray-200" />
        </section>
      </div>

      {/* Gains & Benefits */}
      <section className="bg-gray-50 pt-5 pb-10">
        <div
          className="max-w-5xl mx-auto px-6 text-center"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {/* Section Badge */}
          <div className="pre-heading-tag">
            {t("aboutUs.gains.badge")}
          </div>

          {/* Section Title */}
          <h2 className="big-heading-1">
            {t("aboutUs.gains.title")}{" "}
       
              {t("aboutUs.gains.companyName")}
      
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mb-10">
            {t("aboutUs.gains.description")}
          </p>

          {/* Benefits Grid */}
          <div className={`grid md:grid-cols-2 gap-6`}>
  {Array.isArray(benefits) &&
    benefits.map((benefit, idx) => (
      <div
        key={idx}
        className={`flex items-start ${
          isRTL ? "space-x-reverse space-x-3" : "space-x-3"
        }`}
      >
        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
        <p className="text-gray-700 leading-relaxed">{benefit}</p>
      </div>
    ))}
</div>
        </div>
      </section>
    </section>
  );
}
