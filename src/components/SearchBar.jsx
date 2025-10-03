export default function SearchBar({
  presets,
  selected,
  onChange,
  useDemo,
  onToggleDemo,
  onRefresh,
}) {
  return (
    <section className="panel controls">
      <div className="row">
        <label className="label">City</label>
        <select
          value={selected.label}
          onChange={(e) =>
            onChange(presets.find((p) => p.label === e.target.value))
          }
        >
          {presets.map((p) => (
            <option key={p.label} value={p.label}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div className="row">
        <label className="switch">
          <input
            type="checkbox"
            checked={useDemo}
            onChange={onToggleDemo}
          />
          <span /> Demo mode
        </label>
      </div>

      <button className="btn" onClick={onRefresh}>
        Refresh
      </button>
    </section>
  );
}
