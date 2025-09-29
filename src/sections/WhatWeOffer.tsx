import { useTranslation } from "react-i18next";
import FMButton from "../components/Button";
import PreHeading from "../components/PreHeading";
import Heading from "../components/Heading";
import Paragraph from "../components/Paragraph";
import List from "../components/List";
import CustomImage from "../components/CustomImage";
import CustomSection from "../components/CustomSection";


export default function WhatWeOffer() {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === "ar";

  return (
      <CustomSection className="bg-light-blue ">
      <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div className="flex justify-center">
          <CustomImage
        src="/assets/images/what-we-offer.jpg"
        alt="What We Offer"
      />
        </div>

        <div>
          <PreHeading as="span">{t("whatWeOffer.whatWeOfferPreheading")}</PreHeading>
          <Heading as="h4">{t("whatWeOffer.whatWeOfferHeading")}</Heading>
          
          <Paragraph>
            {t("whatWeOffer.whatWeOfferDesc")}
          </Paragraph>

          <Heading as="h4">{t("whatWeOffer.ourApproch")}</Heading>

          <Paragraph>
            {t("whatWeOffer.ourApprochDetail")}
          </Paragraph>
        
          <List
  items={[
    t("whatWeOffer.listItem1"),
    t("whatWeOffer.listItem2"),
    t("whatWeOffer.listItem3"),
  ]}
/>


          <Paragraph>{t("whatWeOffer.endPara")}</Paragraph>

          <FMButton url="/services" text={t("btn.learnAboutServices")} />

          {/* <button className="bg-blue-700 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-800 transition">
            Learn More about our services
          </button> */}
        </div>
      </div>
      </div>
      </CustomSection>

  );
}
