const CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Drizzle",
  61: "Rain",
  71: "Snow fall",
  80: "Rain showers",
};

export async function fetchOpenMeteo(lat, lon) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current:
      "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  }).toString();

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return normalize(json);
}

export async function demoData() {
  const now = new Date();
  const dailyCount = 7;
  const daily = {
    time: Array.from({ length: dailyCount }, (_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      return d.toISOString().slice(0, 10);
    }),
    temperature_2m_max: [31, 32, 33, 31, 30, 30, 29],
    temperature_2m_min: [25, 24, 24, 25, 24, 23, 24],
  };
  const current = {
    temperature_2m: 30.5,
    relative_humidity_2m: 68,
    weather_code: 2,
    wind_speed_10m: 12.2,
    time: now.toISOString(),
  };
  return normalize({ current, daily });
}

function normalize(json) {
  const timePretty = new Date(json.current.time).toLocaleString();
  const description = CODES[json.current.weather_code] || "—";
  return {
    current: { ...json.current, timePretty, description },
    daily: json.daily,
  };
}
