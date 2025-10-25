import React from "react";
import { Sun, Cloud, CloudRain, CloudSun, Snowflake, CloudDrizzle, CloudFog, CloudLightning } from "lucide-react";

export type ForecastItem = {
  date: string;          // "2025-10-24"
  minC: number;
  maxC: number;
  condition: string;     // e.g., "Clear", "Clouds", "Rain",
};

type Unit = "C" | "F";

type Props = {
  item: ForecastItem;
  unit?: Unit;           // "C" | "F" (default "C")
};

const iconFor = (condition: string) => {
  const s = condition.toLowerCase();
  if (s.includes("thunder")) return CloudLightning;
  if (s.includes("drizzle")) return CloudDrizzle;
  if (s.includes("rain"))    return CloudRain;
  if (s.includes("snow"))    return Snowflake;
  if (s.includes("fog") || s.includes("mist") || s.includes("haze")) return CloudFog;
  if (s.includes("partly") || s.includes("few")) return CloudSun;
  if (s.includes("cloud"))   return Cloud;
  if (s.includes("clear"))   return Sun;
  return Cloud;
};

const dayName = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, { weekday: "short" }); // Mon, Tue…

const convert = (c: number, unit: Unit) => (unit === "C" ? Math.round(c) : Math.round((c * 9) / 5 + 32));
const symbol = (unit: Unit) => (unit === "C" ? "°C" : "°F");

const ForecastCard: React.FC<Props> = ({ item, unit = "C" }) => {
  const Icon = iconFor(item.condition);
  const min = convert(item.minC, unit);
  const max = convert(item.maxC, unit);

  return (
    <div
      className="flex-none w-[180px] sm:w-auto rounded-xl bg-[#121731] border border-darkBorder
                 p-4 text-center hover:border-brand-blue/60 transition-colors"
      role="group"
      aria-label={`${dayName(item.date)} forecast`}
    >
      <p className="text-white/90 font-medium">{dayName(item.date)}</p>

      <div className="my-3 flex items-center justify-center">
        <Icon className="w-8 h-8 text-brand-yellow" aria-hidden />
      </div>

      <p className="text-white/80 text-sm truncate">{item.condition}</p>

      <p className="mt-2 text-sm text-white/70">
        <span className="text-white font-semibold">{max}{symbol(unit)}</span>
        <span className="mx-1 text-white/40">/</span>
        <span>{min}{symbol(unit)}</span>
      </p>
    </div>
  );
};

export default ForecastCard;
