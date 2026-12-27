import { useCallback } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../Contexts/CartContext";
import MovieCard from "../Components/Card";
import EmptyState from "../Components/common/EmptyState";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, addToCart } = useCart();
  const favoriteMovies = favorites.filter((movie) => typeof movie === "object" && movie?.id);
  const legacyTitles = favorites.filter((movie) => typeof movie === "string");
  const handleAddToCart = useCallback((movie, quantity) => addToCart(movie, quantity), [addToCart]);

  return (
    <section className="favorites-page">
      <h1 className="page-title">Избранное ({favorites.length})</h1>
      {favorites.length === 0 ? (
        <EmptyState
          title="Избранное пока пусто"
          message="Нажимай на сердечко в карточке фильма, чтобы сохранить его здесь."
          actionText="Открыть каталог"
          actionTo="/movies"
        />
      ) : (
        <>
          {favoriteMovies.length > 0 && (
            <div className="movie-grid">
              {favoriteMovies.map((movie) => (
                <div className="movie-item" key={movie.id}>
                  <MovieCard movie={movie} onAddToCart={handleAddToCart} />
                  <Link className="movie-details-link" to={`/movie/${movie.id}`}>Подробнее о фильме</Link>
                </div>
              ))}
            </div>
          )}
          {legacyTitles.length > 0 && (
            <div className="legacy-favorites">
              <p>Ранее сохранённые фильмы:</p>
              {legacyTitles.map((title) => (
                <div className="favorite-item" key={title}>
                  <span>{title}</span>
                  <button className="remove-button" onClick={() => toggleFavorite(title)}>Удалить</button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}