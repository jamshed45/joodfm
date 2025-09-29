import { useTranslation } from "react-i18next";
import PreHeading from "../components/PreHeading";
import Heading from "../components/Heading";
import CustomSection from "../components/CustomSection";
import Paragraph from "../components/Paragraph";
import Card from "../components/Card";
import { FaSearch, FaHandshake } from "react-icons/fa";

export default function WhyWeDoIt() {
    const { t } = useTranslation();

const services = [
  {
    icon: <FaSearch size={40} className="mx-auto mb-4 text-black filter grayscale hover:grayscale-0 transition" />,
    title: t("whyWeDoIt.deepUnderstanding.title"),
    desc: t("whyWeDoIt.deepUnderstanding.desc"),
  },
  {
    icon: <FaHandshake size={40} className="mx-auto mb-4 text-black filter grayscale hover:grayscale-0 transition" />,
    title: t("whyWeDoIt.strategicPartnership.title"),
    desc: t("whyWeDoIt.strategicPartnership.desc"),
  },
];

  return (
      <CustomSection className="max-w-screen-xl mx-auto">
      <PreHeading as="div" className="text-center">{t("whyWeDoIt.whyWeDoItPreheading")}</PreHeading>
      <Heading as="h2" className="text-center mb-8">{t("whyWeDoIt.whyWeDoItHeading")}</Heading>
      <Paragraph className="text-center max-w-3xl mx-auto">
      {t("whyWeDoIt.whyWeDoItDesc")}
      </Paragraph>
      <Heading as="h2" className="text-center mb-8">{t("whyWeDoIt.whyWeDoItSubHeading")}</Heading>
      <div className="grid md:grid-cols-2 gap-6">
                {services.map((service, idx) => (
                  <Card
                    key={idx}
                    icon={service.icon}
                    title={service.title}
                    description={service.desc}
                  /> 
                ))}
              </div>

    </CustomSection>
  );
}
