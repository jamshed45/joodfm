import React from "react";
import { ReactNode } from "react";


type Stat = {
  icon?: ReactNode;       
  value: string | number; 
  label: string;          
  // sub?: string; 
};

type StatsGridProps = {
  stats: Stat[];
};

export default function StatsGrid({ stats }: StatsGridProps) {
  return (
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
  {stats.map((stat, idx) => (
    <div key={idx} className="flex flex-col items-center">
      {/* Icon */}
      {stat.icon && (
        <div className="mb-2 filter   transition">
          {stat.icon}
        </div>
      )}

      {/* Value + Label */}
      <span className="text-[40px] font-bold">
        {stat.value}
      </span>
      <span className="text-sm font-normal block">
        {stat.label}
      </span>

      {/* Optional Subtext */}
      {/* {stat.sub && (
        <p className="text-sm mt-1">{stat.sub}</p>
      )} */}
    </div>
  ))}
</div>

  );
}
