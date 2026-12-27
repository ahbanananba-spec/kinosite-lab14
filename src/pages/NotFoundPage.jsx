import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="empty-state not-found-page">
      <h1>404 — Страница не найдена</h1>
      <p>Такого раздела или фильма в KinoSite нет.</p>
      <Link className="action-link" to="/">Вернуться на главную</Link>
    </section>
  );
}