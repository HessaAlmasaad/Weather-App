import React from "react";
import Header from "./components/Header";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import ForecastGrid from "./components/ForecastGrid";
import ErrorAlert from "./components/ErrorAlert";
import CurrentWeatherSkeleton from "./components/LoadingSkeleton";
import { useWeather } from "./hooks/useWeather";
import { getCurrentPosition } from "./lib/geo";

function App() {
  const {
    loading,
    error,
    data,
    searchCity,
    searchByCoords,
    currentLabel,
    dailyLabeled,
  } = useWeather();

  const [unit, setUnit] = React.useState<"C" | "F">("C");
  const [locating, setLocating] = React.useState(false);
  const [localError, setLocalError] = React.useState<string | null>(null);

  const handleUseLocation = async () => {
    try {
      setLocalError(null);
      setLocating(true);
      const pos = await getCurrentPosition(); 
      await searchByCoords(pos.coords.latitude, pos.coords.longitude);
    } catch (e: any) {
      const map: Record<string, string> = {
        denied: "Location permission denied. Please allow access and try again.",
        unavailable: "Location service unavailable on this device.",
        timeout: "Getting your location timed out. Try again.",
        unsupported: "Geolocation is not supported in this browser.",
      };
      setLocalError(map[e?.code] ?? "Could not get your location.");
      console.error("geolocation error:", e);
    } finally {
      setLocating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-navy text-textOnDark">
      <Header
        onSearch={searchCity}
        unit={unit}
        setUnit={setUnit}
        onUseLocation={handleUseLocation}
        locating={locating}
      />

      <main className="mx-auto w-full max-w-[1400px] px-6 lg:px-8 py-8 space-y-6">
        {(localError || error) && (
          <ErrorAlert
            title="Unable to load weather"
            message={localError ?? error!}
            cta="Retry"
            onRetry={handleUseLocation}
          />
        )}

        {loading && <CurrentWeatherSkeleton />}

        {!loading && !error && data && (
          <>
            <CurrentWeatherCard
              city={data.city}
              country={data.country}
              tempC={data.current.temperature}
              condition={currentLabel ?? "—"}
              humidity={data.current.humidity}
              windKph={data.current.wind}
              unit={unit}
              asOf={new Date().toLocaleString()}
            />
            <ForecastGrid
              days={dailyLabeled.slice(0, 5)}
              unit={unit}
              title="5-Day Forecast"
            />
          </>
        )}

        {!loading && !error && !data && (
          <section className="bg-darkCard border border-darkBorder rounded-2xl p-6 text-white/70 text-center">
            Search a city or use your location to begin.
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
