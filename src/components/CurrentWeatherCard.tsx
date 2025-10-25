import React from "react";
import { MapPin, Sun, Cloud, CloudRain, Wind, Droplets, CloudSun } from "lucide-react";

type Unit = "C" | "F";
type Props = {
  city: string;
  country?: string;
  tempC: number;
  condition: string;           // "Clear" | "Clouds" | "Rain" |
  humidity: number;
  windKph: number;
  unit?: Unit;                 // default "C"
  asOf?: string;
};

const iconFor = (c: string) => {
  const s = c.toLowerCase();
  if (s.includes("clear")) return Sun;
  if (s.includes("rain")) return CloudRain;
  if (s.includes("partly") || s.includes("few")) return CloudSun;
  if (s.includes("cloud")) return Cloud;
  return Cloud;
};

const CurrentWeatherCard: React.FC<Props> = ({
  city,
  country,
  tempC,
  condition,
  humidity,
  windKph,
  unit = "C",
  asOf,
}) => {
  const Icon = iconFor(condition);
  const temp = unit === "C" ? Math.round(tempC) : Math.round((tempC * 9) / 5 + 32);
  const unitSymbol = unit === "C" ? "°C" : "°F";

  return (
    <section className="bg-darkCard border border-darkBorder rounded-2xl p-5 md:p-6 lg:p-8 shadow-card">
      {/* header row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-white/90">
          <MapPin className="w-4 h-4 text-brand-teal" />
          <h2 className="text-base md:text-lg font-semibold">
            {city}{country ? `, ${country}` : ""}
          </h2>
        </div>
        {asOf && <p className="text-xs md:text-sm text-white/60">{asOf}</p>}
      </div>

      {/* content: becomes 2 columns at md */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
        {/* left column */}
        <div>
          <div className="flex items-baseline gap-2 md:gap-3">
            <span className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">{temp}</span>
            <span className="text-xl md:text-2xl lg:text-3xl text-white/80">{unitSymbol}</span>
          </div>

          <p className="mt-3 inline-flex items-center gap-2 text-white/85">
            <Icon className="w-5 h-5 md:w-6 md:h-6 text-brand-blue" />
            <span className="text-base md:text-lg font-medium">{condition}</span>
          </p>

        
          <div className="mt-5 grid grid-cols-2 gap-4 max-w-xs">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-brand-teal" />
              <div className="text-xs md:text-sm">
                <p className="text-white/60">Humidity</p>
                <p className="text-white font-medium">{humidity}%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-brand-blue" />
              <div className="text-xs md:text-sm">
                <p className="text-white/60">Wind</p>
                <p className="text-white font-medium">{windKph} km/h</p>
              </div>
            </div>
          </div>
        </div>

        {/* right column */}
        <div className="flex md:justify-end">
          <div className="h-24 w-24 md:h-32 md:w-32 lg:h-36 lg:w-36 rounded-2xl bg-[#121731] border border-darkBorder
                          flex items-center justify-center">
            <Icon className="w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 text-brand-yellow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurrentWeatherCard;
