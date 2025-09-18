import SubPageBanner from "../components/SubPageBanner";
import { useTranslation } from "react-i18next";
import React, { useEffect, useState } from "react";
import { projects } from "../lib/api";
import ClientLogo from "../components/ClientLogo";
import parse from "html-react-parser";

// ✅ Define interface for project
interface Project {
  id: number;
  en_name: string;
  ar_name: string;
  en_location: string | null;
  ar_location: string | null;
  en_scope: string | null;
  ar_scope: string | null;
  en_objective: string | null;
  ar_objective: string | null;
  image: string | null;
  created_at?: string;
  updated_at?: string;
}

const Partners = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const [data, setData] = useState<Project[]>([]); // ✅ Typed state

  useEffect(() => {
    async function fetchProjects() {
      try {
        const result: Project[] = await projects(); // ✅ Cast API result
        setData(result);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    }
    fetchProjects();
  }, []);

  return (
    <>
      <SubPageBanner
        image="/assets/images/image.jpg"
        title={t("partner.bannerTitle")}
        subtitle={t("partner.bannerSubtitle")}
      />

      <section className="py-16 px-4 md:px-10">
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
            <h2 className="big-heading-1">{t("partner.Title")}</h2>
            {parse(t("partner.Content"))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6 max-w-7xl mx-auto p-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="border rounded-3xl border-[#e3e3e3] p-6 bg-white hover:shadow-lg transition"
          >
            <div className="flex items-start gap-6">
              {/* Image + Vertical line */}
              <div className="flex items-stretch gap-4 w-70">
                <img
                  src={item.image ?? "/assets/images/placeholder.png"}
                  alt={isRTL ? item.ar_name : item.en_name}
                  className="w-60 h-60 object-cover rounded-xl shadow-sm"
                />
                <div className="w-px ml-2 bg-[#e3e3e3]"></div>
              </div>

              {/* Text content */}
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold text-gray-900">
                  {isRTL ? item.ar_name : item.en_name}
                </h3>

                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-700">
                    {isRTL ? "الموقع:" : "Location:"}{" "}
                  </span>
                  {isRTL ? item.ar_location : item.en_location}
                </p>

                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-700">
                    {isRTL ? "النطاق:" : "Scope:"}
                  </span>
                  <p>{isRTL ? item.ar_scope : item.en_scope}</p>
                </div>

                <div className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-700">
                    {isRTL ? "الهدف:" : "Objective:"}
                  </span>
                  <p className="mt-1 text-gray-600 leading-relaxed">
                    {isRTL ? item.ar_objective : item.en_objective}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ClientLogo />
    </>
  );
};

export default Partners;
