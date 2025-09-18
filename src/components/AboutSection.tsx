import { useTranslation } from "react-i18next";
import parse from "html-react-parser";

// export default function AboutSection() {
const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <>
    <section className="py-16 px-4 text-center font-sans">

      <div className="pre-heading-tag">{t("homeContent.whoWeAre")}</div>

      <h2 className="big-heading-1">{t("homeContent.whoWeAreSubtitle")}</h2>

      <p className="max-w-4xl mx-auto text-lightGray text-base md:text-lg leading-relaxed">
        {parse(t("homeContent.whoWeAreDetail"))}
      </p>

      <hr className="mt-12 border-t border-gray-200" />
    </section>
    </>
  );
};
export default AboutSection;
