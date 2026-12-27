import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { fetchMovies, movieGenres } from "../services/api";
import { useCart } from "../Contexts/CartContext";
import MovieList from "../Components/movie/MovieList";
import CategoryFilter from "../Components/CategoryFilter";
import Loader from "../Components/common/Loader";
import ErrorMessage from "../Components/common/ErrorMessage";
import EmptyState from "../Components/common/EmptyState";
import MovieFilters from "../Components/movie/MovieFilters";

export default function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: movies = [], loading, error, refetch } = useFetch(fetchMovies);
  const movieList = Array.isArray(movies) ? movies : [];

  const { addToCart } = useCart();

  const currentSearch = searchParams.get("q") || "";
  const genre = searchParams.get("genre") || "Все";
  const sortOrder = searchParams.get("sort") || "default";
  const [searchInput, setSearchInput] = useState(currentSearch);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);
    if (debouncedSearch.trim()) nextParams.set("q", debouncedSearch.trim());
    else nextParams.delete("q");

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [debouncedSearch, searchParams, setSearchParams]);

  const filteredMovies = useMemo(() => {
    const normalizedSearch = currentSearch.toLocaleLowerCase().trim();
    const result = movieList.filter((movie) => {
      const matchesGenre = genre === "Все" || movie.genre === genre;
      const matchesSearch =
        movie.title.toLocaleLowerCase().includes(normalizedSearch) ||
        movie.description.toLocaleLowerCase().includes(normalizedSearch);
      return matchesGenre && matchesSearch;
    });

    if (sortOrder === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortOrder === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sortOrder === "year-desc") result.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));

    return result;
  }, [movies, currentSearch, genre, sortOrder]);

  const updateParam = useCallback((key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === "Все" || value === "default") nextParams.delete(key);
    else nextParams.set(key, value);
    setSearchParams(nextParams);
  }, [searchParams, setSearchParams]);

  const handleAddToCart = useCallback((movie, quantity) => {
    addToCart(movie, quantity);
  }, [addToCart]);

  const resetFilters = useCallback(() => {
    setSearchInput("");
    setSearchParams({});
  }, [setSearchParams]);

  return (
    <section className="movies-page">
      <div className="page-heading-row">
        <div>
          <h1 className="page-title">Каталог фильмов</h1>
          <p>Выбирай фильм и добавляй билеты в корзину.</p>
        </div>
        {!loading && !error && <span className="catalog-count">Фильмов: {movies.length}</span>}
      </div>

      <MovieFilters
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        sortOrder={sortOrder}
        onSortChange={(value) => updateParam("sort", value)}
        onReset={resetFilters}
      />

      <CategoryFilter
        categories={movieGenres}
        activeCategory={genre}
        onCategoryChange={(value) => updateParam("genre", value)}
      />

      {loading && <Loader message="Загружаем фильмы из API..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && filteredMovies.length === 0 && (
        <EmptyState
          title="Фильмы не найдены"
          message="Измени поисковый запрос или выбери другой жанр."
          actionText="Сбросить фильтры"
          onAction={resetFilters}
        />
      )}
      {!loading && !error && filteredMovies.length > 0 && (
        <MovieList movies={filteredMovies} onAddToCart={handleAddToCart} />
      )}
    </section>
  );
}