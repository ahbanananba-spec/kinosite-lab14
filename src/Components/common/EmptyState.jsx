import { Link } from "react-router-dom";

export default function EmptyState({
  title = "Здесь пока пусто",
  message,
  actionText,
  actionTo,
  onAction,
}) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {actionText && actionTo && (
        <Link className="action-link" to={actionTo}>
          {actionText}
        </Link>
      )}
      {actionText && onAction && (
        <button className="action-button" type="button" onClick={onAction}>
          {actionText}
        </button>
      )}
    </div>
  );
}