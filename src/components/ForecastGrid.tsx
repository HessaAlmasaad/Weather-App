import React from "react";
import ForecastCard, { type ForecastItem } from "./ForecastCard";

type Unit = "C" | "F";

type Props = {
  days: ForecastItem[];        
  unit?: Unit;
  title?: string;
  isLoading?: boolean;
  error?: string | null;
};

const ForecastGrid: React.FC<Props> = ({
  days,
  unit = "C",
  title = "5-Day Forecast",
  isLoading,
  error,
}) => {
  const visibleDays = (days ?? []).slice(0, 5); 

  return (
    <section className="bg-darkCard border border-darkBorder rounded-2xl p-6 shadow-card">
      <h2 className="text-white/90 font-semibold text-lg">{title}</h2>

      {isLoading && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-[#121731] border border-darkBorder p-4 animate-pulse h-32" />
          ))}
        </div>
      )}

      {!isLoading && error && (
        <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/10 text-red-300 px-4 py-3">
          {error}
        </div>
      )}

      {!isLoading && !error && visibleDays.length > 0 && (
        <>
          {/* Mobile: horizontal snap */}
          <div className="mt-4 flex gap-4 overflow-x-auto sm:hidden snap-x snap-mandatory hide-scroll">
            {visibleDays.map((d) => (
              <div key={d.date} className="snap-start">
                <ForecastCard item={d} unit={unit} />
              </div>
            ))}
          </div>

          {/* Tablet/Desktop: grid */}
          <div className="mt-4 hidden sm:grid grid-cols-3 md:grid-cols-5 gap-4">
            {visibleDays.map((d) => (
              <ForecastCard key={d.date} item={d} unit={unit} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ForecastGrid;
