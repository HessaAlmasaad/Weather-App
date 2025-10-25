import { useCallback, useState } from "react";
import { http } from "../lib/http";
import type { WeatherData, GeoResult } from "../types/weather";
import { codeToCondition } from "../utils/weatherCode";

type State = { loading: boolean; error: string | null; data: WeatherData | null; };

export function useWeather() {
  const [state, setState] = useState<State>({ loading: false, error: null, data: null });

  const buildWeather = (first: GeoResult) => async (): Promise<WeatherData> => {
    const forecastUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${first.latitude}&longitude=${first.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
    const fcRes = await http.get(forecastUrl);

    const current = {
      temperature: fcRes.data?.current?.temperature_2m ?? 0,
      humidity: fcRes.data?.current?.relative_humidity_2m ?? 0,
      wind: fcRes.data?.current?.wind_speed_10m ?? 0,
      code: fcRes.data?.current?.weather_code ?? 0,
    };

    const days: string[] = fcRes.data?.daily?.time ?? [];
    const minArr: number[] = fcRes.data?.daily?.temperature_2m_min ?? [];
    const maxArr: number[] = fcRes.data?.daily?.temperature_2m_max ?? [];
    const codeArr: number[] = fcRes.data?.daily?.weather_code ?? [];

    const daily = days.map((d, i) => ({
      date: d,
      minC: Math.round(minArr[i]),
      maxC: Math.round(maxArr[i]),
      code: codeArr[i],
    }));

    return {
      city: first.name,
      country: first.country,
      lat: first.latitude,
      lon: first.longitude,
      current,
      daily,
    };
  };

  const searchCity = useCallback(async (city: string) => {
    const q = city.trim();
    if (!q) return;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1`;
      const geoRes = await http.get(geoUrl);
      const first: GeoResult | undefined = geoRes.data?.results?.[0] && {
        name: geoRes.data.results[0].name,
        country: geoRes.data.results[0].country,
        latitude: geoRes.data.results[0].latitude,
        longitude: geoRes.data.results[0].longitude,
      };
      if (!first) { setState({ loading: false, error: "City not found.", data: null }); return; }
      const data = await buildWeather(first)();
      setState({ loading: false, error: null, data });
    } catch (err: any) {
      const msg = err?.response?.status === 429
        ? "Rate limit reached. Please wait and try again."
        : "Network error. Please try again.";
      setState({ loading: false, error: msg, data: null });
    }
  }, []);

const searchByCoords = useCallback(async (lat: number, lon: number) => {
  setState((s) => ({ ...s, loading: true, error: null }));

  
  async function reverseOpenMeteo(): Promise<GeoResult | undefined> {
    try {
      const revRes = await http.get(
        "https://geocoding-api.open-meteo.com/v1/reverse",
        { params: { latitude: lat, longitude: lon, count: 10, language: "en" } }
      );

      const results: any[] = revRes.data?.results ?? [];
      if (!results.length) return undefined;

     
      const populated = results
        .filter((r) => r?.feature_class === "P")
        .sort((a, b) => (b?.population ?? 0) - (a?.population ?? 0));
      const best = populated[0] ?? results[0];

      const name = best?.name ?? best?.admin1 ?? best?.admin2;
      if (!name) return undefined;

      return {
        name,
        country: best?.country ?? best?.country_code,
        latitude: best?.latitude ?? lat,
        longitude: best?.longitude ?? lon,
      };
    } catch {
      return undefined; // CORS/network/etc
    }
  }

  // Fallback: BigDataCloud reverse geocode (no key, CORS-friendly)
  async function reverseBigDataCloud(): Promise<GeoResult | undefined> {
    try {
      const b = await http.get(
        "https://api.bigdatacloud.net/data/reverse-geocode-client",
        { params: { latitude: lat, longitude: lon, localityLanguage: "en" } }
      );
      const name =
        b.data?.city ||
        b.data?.locality ||
        b.data?.principalSubdivision ||
        b.data?.localityInfo?.administrative?.[0]?.name;
      const country = b.data?.countryName || b.data?.countryCode;
      if (!name) return undefined;
      return { name, country, latitude: lat, longitude: lon };
    } catch {
      return undefined;
    }
  }

  try {
    const place = (await reverseOpenMeteo()) ?? (await reverseBigDataCloud());

    const target: GeoResult =
      place ?? { name: "My Location", country: undefined, latitude: lat, longitude: lon };

    const data = await buildWeather(target)();

    setState({
      loading: false,
      error: null,
      data: {
        ...data,
        city: target.name,       // e.g., "Riyadh"
        country: target.country, // e.g., "Saudi Arabia"
      },
    });
  } catch (err: any) {
    const msg =
      err?.response?.status === 429
        ? "Rate limit reached by the weather service. Please wait and try again."
        : err?.message ?? "Failed to fetch location weather.";
    setState({ loading: false, error: msg, data: null });
  }
}, []);



  return {
    ...state,
    searchCity,
    searchByCoords,
    currentLabel: state.data ? codeToCondition(state.data.current.code) : null,
    dailyLabeled: state.data ? state.data.daily.map(d => ({ ...d, condition: codeToCondition(d.code) })) : [],
  };
}
