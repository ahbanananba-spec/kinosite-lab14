import { memo } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../Card";

function MovieList({ movies, onAddToCart }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <div className="movie-item" key={movie.id}>
          <MovieCard movie={movie} onAddToCart={onAddToCart} />
          <Link className="movie-details-link" to={`/movie/${movie.id}`}>
            Подробнее о фильме
          </Link>
        </div>
      ))}
    </div>
  );
}

export default memo(MovieList);