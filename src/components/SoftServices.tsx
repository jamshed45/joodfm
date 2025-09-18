// src/components/SoftServices.js

import { useTranslation } from "react-i18next";

const services = [
  {
    icon: "👤",
    titleKey: "homeContent.dedicatedManagerTitle",
    descKey: "homeContent.dedicatedManagerDesc",
  },
  {
    icon: "🛠️",
    titleKey: "homeContent.scheduledMaintenanceTitle",
    descKey: "homeContent.scheduledMaintenanceDesc",
  },
  {
    icon: "🚨",
    titleKey: "homeContent.emergencySupportTitle",
    descKey: "homeContent.emergencySupportDesc",
  },
];

export default function SoftServices() {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 text-gray-800 py-10">
      <div className="text-center">
        <div className="pre-heading-tag">{t("homeContent.softServices")}</div>
        <h2 className="big-heading-1">{t("homeContent.mainTitle")}</h2>
      </div>

      {/* Services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10 px-4">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-lg shadow-sm text-center"
          >
            <div className="text-4xl mb-4">
            {service.icon}
            </div>
            <h3 className="small-heading-1">{t(service.titleKey)}</h3>
            <p className="text-sm text-gray-600">{t(service.descKey)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
