export type GeoPermissionError =
  | "denied"
  | "unavailable"
  | "timeout"
  | "unsupported";

export function getCurrentPosition(
  opts: PositionOptions = { enableHighAccuracy: false, timeout: 15000, maximumAge: 0 }
): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject({ code: "unsupported" as GeoPermissionError, message: "Geolocation is not supported." });
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, (err) => {
      const map: Record<number, GeoPermissionError> = {
        1: "denied",
        2: "unavailable",
        3: "timeout",
      };
      reject({ code: map[err.code] ?? "unavailable", message: err.message });
    }, opts);
  });
}
