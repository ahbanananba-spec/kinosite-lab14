export default function Loader({ message = "Загрузка..." }) {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      {message}
    </div>
  );
}