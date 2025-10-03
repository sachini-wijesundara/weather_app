import { useEffect, useMemo, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import ForecastList from "./components/ForecastList.jsx";
import { fetchOpenMeteo, demoData } from "./services/openMeteo.js";

const PRESETS = [
  { label: "Colombo, LK", lat: 6.9271, lon: 79.8612 },
  { label: "London, UK", lat: 51.5072, lon: -0.1276 },
  { label: "San Francisco, US", lat: 37.7749, lon: -122.4194 },
  { label: "Tokyo, JP", lat: 35.6762, lon: 139.6503 },
];

export default function App() {
  const [city, setCity] = useState(PRESETS[0]);
  const [useDemo, setUseDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);

  const title = useMemo(
    () => `React Weather — ${useDemo ? "Demo" : "Live"}`,
    [useDemo]
  );

  async function loadWeather({ lat, lon }) {
    setLoading(true);
    setError("");
    try {
      const data = useDemo ? await demoData() : await fetchOpenMeteo(lat, lon);
      setWeather(data);
    } catch (e) {
      setError(e?.message || "Failed to load weather.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather({ lat: city.lat, lon: city.lon });
  }, [city, useDemo]);

  return (
    <div className="app">
      <header className="header">
        <h1>{title}</h1>
        <p className="muted">
          Components • Props • State • Fetch (Open-Meteo) • Demo mode
        </p>
      </header>

      <SearchBar
        presets={PRESETS}
        selected={city}
        onChange={setCity}
        useDemo={useDemo}
        onToggleDemo={() => setUseDemo(v => !v)}
        onRefresh={() => loadWeather({ lat: city.lat, lon: city.lon })}
      />

      {loading && <div className="panel">Loading…</div>}
      {error && <div className="panel error">{error}</div>}

      {weather && !loading && !error && (
        <>
          <WeatherCard locationLabel={city.label} current={weather.current} />
          <ForecastList daily={weather.daily} />
        </>
      )}

      <footer className="footer">
        <small className="muted">
          Data: <a href="https://open-meteo.com/" target="_blank">Open-Meteo</a> • Built with React (Vite)
        </small>
      </footer>
    </div>
  );
}
