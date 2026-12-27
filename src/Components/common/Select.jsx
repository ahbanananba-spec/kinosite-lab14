export default function Select({
  label,
  id,
  name,
  value,
  onChange,
  options,
  error,
}) {
  const selectId = id || name;

  return (
    <div className="form-group">
      {label && <label htmlFor={selectId}>{label}</label>}
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}