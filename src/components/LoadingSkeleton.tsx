import React from "react";

const CurrentWeatherSkeleton: React.FC = () => (
  <section className="bg-darkCard border border-darkBorder rounded-2xl p-5 md:p-6 lg:p-8 shadow-card">
    {/* header row */}
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <div className="h-5 w-48 bg-white/10 rounded animate-pulse" />
      <div className="h-4 w-24 bg-white/10 rounded animate-pulse" />
    </div>

    {/* content row */}
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
      <div className="space-y-4">
        <div className="h-16 w-40 bg-white/10 rounded animate-pulse" />
        <div className="h-5 w-32 bg-white/10 rounded animate-pulse" />
        <div className="mt-6 grid grid-cols-2 gap-4 max-w-xs">
          <div className="h-10 bg-white/10 rounded animate-pulse" />
          <div className="h-10 bg-white/10 rounded animate-pulse" />
        </div>
      </div>
      <div className="h-28 w-28 md:h-36 md:w-36 bg-white/10 rounded-2xl animate-pulse mx-auto md:mx-0" />
    </div>
  </section>
);

export default CurrentWeatherSkeleton;
