import SubPageBanner from "../components/SubPageBanner";
import { useTranslation } from "react-i18next";

import AboutUsSectionIntro from "../components/AboutUsSectionIntro";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <>
      <SubPageBanner
        image="/assets/images/image.jpg"
        title={t("aboutUs.bannerTitle")}
        subtitle={t("aboutUs.bannerSubtitle")}
      />
      <AboutUsSectionIntro />

    </>
  );
};

export default AboutUs;



