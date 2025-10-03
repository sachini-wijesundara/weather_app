function formatTemp(t) {
  return `${Math.round(t)}°C`;
}

export default function WeatherCard({ locationLabel, current }) {
  return (
    <section className="panel current">
      <div className="current-left">
        <h2>{locationLabel}</h2>
        <div className="temp">{formatTemp(current.temperature_2m)}</div>
        <div className="muted">
          {current.timePretty} • {current.description}
        </div>
      </div>
      <div className="current-right">
        <div className="chip">Wind: {Math.round(current.wind_speed_10m)} km/h</div>
        <div className="chip">Humidity: {current.relative_humidity_2m}%</div>
      </div>
    </section>
  );
}
