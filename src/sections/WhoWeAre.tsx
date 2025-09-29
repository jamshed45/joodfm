import { useTranslation } from "react-i18next";
import PreHeading from "../components/PreHeading";
import Heading from "../components/Heading";
import CustomSection from "../components/CustomSection";
import Paragraph from "../components/Paragraph";

export default function WhoWeAre() {
    const { t } = useTranslation();

  return (
      <CustomSection>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <PreHeading as="span">{t("whoWeAre.whoWeArePreheading")}</PreHeading>
          <Heading as="h2">{t("whoWeAre.whoWeAreHeading")}</Heading>
        </div>
        <div>
          <Paragraph>
            {t("whoWeAre.whoWeAreDesc")}
          </Paragraph>
        </div>
      </div>
    </CustomSection>
  );
}
