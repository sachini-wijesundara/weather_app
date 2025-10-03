function dayName(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
  });
}
function fmt(t) {
  return `${Math.round(t)}°`;
}

export default function ForecastList({ daily }) {
  return (
    <section className="panel">
      <h3>Daily Forecast</h3>
      <ul className="forecast">
        {daily.time.map((date, i) => (
          <li className="forecast-item" key={date}>
            <div className="day">{dayName(date)}</div>
            <div className="bars">
              <div className="bar" />
            </div>
            <div className="temps">
              <span className="max">{fmt(daily.temperature_2m_max[i])}</span>
              <span className="min muted">{fmt(daily.temperature_2m_min[i])}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
