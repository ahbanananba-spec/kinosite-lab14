import { memo, useCallback, useEffect, useState } from "react";
import { useCart } from "../Contexts/CartContext";
import { useTheme } from "../Contexts/ThemeContext";
import Badge from "./Badge";
import RatingStars from "./RatingStars";
import Button from "./common/Button";

function Card({ movie, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { toggleFavorite, isFavorite } = useCart();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const favorite = isFavorite(movie);

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1300);
    return () => clearTimeout(timer);
  }, [added]);

  const handleAdd = useCallback(() => {
    onAddToCart(movie, quantity);
    setAdded(true);
  }, [movie, quantity, onAddToCart]);

  return (
    <article
      className="movie-card"
      style={{
        borderColor: isDark ? "#333" : "#ddd",
        background: isDark ? "#1a1a1a" : "#fff",
        color: isDark ? "#fff" : "#222",
      }}
    >
      <img src={movie.imageUrl} alt={movie.title} loading="lazy" />
      <div className="movie-card-content">
        <Badge label={movie.genre} colorScheme="red" />
        <h3>{movie.title}</h3>
        {movie.year && <p className="movie-year">{movie.year}</p>}
        <p className="movie-description">{movie.description}</p>
        <RatingStars score={movie.rating} reviewsCount={movie.reviewsCount} />
        <p className="movie-price">
          Билет: {Number(movie.price || 2500).toLocaleString("ru-RU")} ₸
        </p>

        <div className="ticket-quantity">
          <button
            type="button"
            aria-label={`Уменьшить количество билетов для ${movie.title}`}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
          >
            −
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label={`Увеличить количество билетов для ${movie.title}`}
            onClick={() => setQuantity((current) => current + 1)}
          >
            +
          </button>
        </div>

        <div className="movie-card-actions">
          <Button onClick={handleAdd}>
            {added ? "Добавлено ✓" : "В корзину"}
          </Button>
          <Button
            variant="outline"
            onClick={() => toggleFavorite(movie)}
            aria-label={favorite ? `Убрать ${movie.title} из избранного` : `Добавить ${movie.title} в избранное`}
          >
            {favorite ? "♥" : "♡"}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default memo(Card);