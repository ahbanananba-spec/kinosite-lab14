import Button from "../common/Button";

export default function MovieDetails({ movie, onAddToCart, onBack, onOpenCatalog }) {
  return (
    <section className="movie-detail-page">
      <div className="movie-detail-poster">
        <img src={movie.imageUrl} alt={movie.title} />
      </div>
      <div className="movie-detail-info">
        <p className="detail-eyebrow">{movie.genre}{movie.year ? ` · ${movie.year}` : ""}</p>
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        <p className="detail-rating">⭐ {movie.rating.toFixed(1)} / 5</p>
        <p>Цена билета: <strong>{movie.price.toLocaleString("ru-RU")} ₸</strong></p>
        <div className="detail-actions">
          <Button onClick={onAddToCart}>Добавить билет в корзину</Button>
          <Button variant="outline" onClick={onBack}>Назад</Button>
          <Button variant="secondary" onClick={onOpenCatalog}>В каталог</Button>
        </div>
      </div>
    </section>
  );
}