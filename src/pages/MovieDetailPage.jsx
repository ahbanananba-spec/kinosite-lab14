import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { fetchMovies } from "../services/api";
import { useCart } from "../Contexts/CartContext";
import MovieDetails from "../Components/movie/MovieDetails";
import Loader from "../Components/common/Loader";
import ErrorMessage from "../Components/common/ErrorMessage";
import EmptyState from "../Components/common/EmptyState";

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { data: movies = [], loading, error, refetch } = useFetch(fetchMovies);
  const movieList = Array.isArray(movies) ? movies : [];
  const movie = movieList.find((item) => String(item.id) === String(id));
  const handleAddToCart = useCallback(() => {
    if (movie) addToCart(movie, 1);
  }, [movie, addToCart]);

  if (loading) return <Loader message="Загружаем информацию о фильме..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;
  if (!movie) {
    return (
      <EmptyState
        title="Фильм не найден"
        message="Возможно, фильм был удалён из каталога."
        actionText="Вернуться в каталог"
        actionTo="/movies"
      />
    );
  }

  return (
    <MovieDetails
      movie={movie}
      onAddToCart={handleAddToCart}
      onBack={() => navigate(-1)}
      onOpenCatalog={() => navigate("/movies")}
    />
  );
}