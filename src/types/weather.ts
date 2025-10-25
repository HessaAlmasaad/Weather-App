export type GeoResult = {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
};

export type CurrentBlock = {
  temperature: number;       // °C from API
  humidity: number;          // %
  wind: number;              // km/h
  code: number;              // weather_code
};

export type DailyItem = {
  date: string;              // ISO
  minC: number;
  maxC: number;
  code: number;              // weather_code
};

export type WeatherData = {
  city: string;
  country?: string;
  lat: number;
  lon: number;
  current: CurrentBlock;
  daily: DailyItem[];        // 5 days forecast
};
