import { useTranslation } from "react-i18next";
import { FaProjectDiagram, FaHeadset, FaGlobe, FaUsers } from "react-icons/fa";
import CustomSection from "../components/CustomSection";
import PreHeading from "../components/PreHeading";
import Heading from "../components/Heading";
import StatsGrid from "../components/StatsGrid";

export default function TrustedManagement() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";



  const stats = [
  {
    icon: <FaProjectDiagram size={40} className="text-deepBlueOne mb-2 mx-auto" />,
    value: "40+",
    label: t("highlights.activeProjects"),
    sub: t("stats.keepFullFaith"), // optional sub text if needed
  },
  {
    icon: <FaHeadset size={40} className="text-deepBlueOne mb-2 mx-auto" />,
    value: "24/7",
    label: t("highlights.emergencySupport"),
    sub: t("stats.consultingBranch"),
  },
  {
    icon: <FaGlobe size={40} className="text-deepBlueOne mb-2 mx-auto" />,
    value: "--",
    label: t("highlights.clientsKingdom"),
    sub: t("stats.professionalDedicated"),
  },
  {
    icon: <FaUsers size={40} className="text-deepBlueOne mb-2 mx-auto" />,
    value: "95%",
    label: t("highlights.clientRetention"),
    sub: t("stats.happyTrustCustomers"),
  },
];

  return (
    <CustomSection>
      <div className="max-w-6xl mx-auto px-4">
          <PreHeading className="text-center">
            {t("stats.trustedManagementPreheading")}
          </PreHeading>
          <Heading as="h2" className="mb-8 text-center">{t("stats.trustedManagementHeading")}</Heading>


            <StatsGrid  stats={stats} />
          
 
      </div>
    </CustomSection> 
  );
}
