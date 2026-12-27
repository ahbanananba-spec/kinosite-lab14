import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-hero">
        <p className="home-eyebrow">ТВОЙ МИР КИНО</p>
        <h1>Открывай истории. Выбирай фильмы. Бронируй билеты.</h1>
        <p>
          Исследуй каталог KinoSite, находи фильмы по жанрам и сохраняй
          понравившиеся картины в избранное.
        </p>
        <Link className="action-link" to="/movies">Перейти в каталог</Link>
      </div>

      <div className="home-features">
        <article>
          <span>🎞️</span>
          <h2>Большой каталог</h2>
          <p>Фильмы разных жанров загружаются из внешнего API.</p>
        </article>
        <article>
          <span>♥</span>
          <h2>Избранное</h2>
          <p>Сохраняй фильмы, которые хочешь посмотреть позже.</p>
        </article>
        <article>
          <span>🎟️</span>
          <h2>Билеты и заказы</h2>
          <p>Добавляй билеты в корзину и просматривай историю заказов.</p>
        </article>
      </div>
    </section>
  );
}