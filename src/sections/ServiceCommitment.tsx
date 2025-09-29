import { useTranslation } from "react-i18next";
import PreHeading from "../components/PreHeading";
import Heading from "../components/Heading";
import CustomSection from "../components/CustomSection";
import Card from "../components/Card";

export default function ServiceCommitment() {
    const { t } = useTranslation();

const services = [
  {
    icon: '👤',
    title: t("serviceCommitment.dedicatedAccountManager.title"),
    desc: t("serviceCommitment.dedicatedAccountManager.desc"),
  },
  {
    icon: '🛠️',
    title: t("serviceCommitment.scheduledMaintenance.title"),
    desc: t("serviceCommitment.scheduledMaintenance.desc"),
  },
  {
    icon: '🚨',
    title: t("serviceCommitment.emergencySupport.title"),
    desc: t("serviceCommitment.emergencySupport.desc"),
  },
];

  return (
      <CustomSection className="max-w-screen-xl mx-auto">
      
      <PreHeading as="div" className="text-center">{t("serviceCommitment.serviceCommitmentPreheading")}</PreHeading>
      <Heading as="h2" className="text-center mb-8">{t("serviceCommitment.serviceCommitmentHeading")}</Heading>
  
      <div className="grid md:grid-cols-3 gap-6">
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
