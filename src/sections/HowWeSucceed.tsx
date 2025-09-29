import React from "react";
import { useTranslation } from "react-i18next";

export default function HowWeSucceed() {
  const { t } = useTranslation();
  return (
    <section className="bg-[#0d2b44] text-white">
      <div className="container px-5 py-5 mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div>
          <img
            src="/assets/images/how-we-succeed.jpg"
            alt="How We Succeed"
            className="shadow-lg object-cover w-full h-full"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl font-bold  mb-6">{t("howWeSucceed.howWeSucceedHeading")}</h2>
          <div
  dangerouslySetInnerHTML={{ __html: t("howWeSucceed.howWeSucceedDesc") }}
/>
        </div>
      </div>
    </section>
  );
}
