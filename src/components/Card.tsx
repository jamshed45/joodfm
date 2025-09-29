import React, { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-[#f5f9fd] rounded-2xl p-8 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300">
      <div className="text-5xl mb-6">{icon}</div>
      <h3 className="text-xl font-semibold text-[#0f3b8f] mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
