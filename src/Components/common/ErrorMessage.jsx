import Button from "./Button";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="empty-state" role="alert">
      <h2>Не удалось загрузить данные</h2>
      <p>{message}</p>
      {onRetry && <Button onClick={onRetry}>Повторить запрос</Button>}
    </div>
  );
}