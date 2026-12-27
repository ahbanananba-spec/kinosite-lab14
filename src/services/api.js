const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NmE4YTk5YjI2ZTIxODVhOTFkYzQyNjkzZDE1YjY5NCIsIm5iZiI6MTc5NTcwNTMzNC44MTMsInN1YiI6IjZiMDg0OWY2MWRmMjIwMTBhYTZlMTY3YSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.e2F1gzyV39RJxXOVYSdxu9JrVeBzj2dCTO8PoEvPw5I";
const API_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const GENRES = {
  28: "Боевик",
  12: "Приключения",
  16: "Анимация",
  35: "Комедия",
  80: "Криминал",
  18: "Драма",
  14: "Фэнтези",
  27: "Ужасы",
  9648: "Детектив",
  10749: "Мелодрама",
  878: "Фантастика",
  53: "Триллер",
  10751: "Семейный",
};

export const movieGenres = [
  "Все",
  ...Object.values(GENRES).filter(
    (genre, index, array) => array.indexOf(genre) === index
  ),
];


export async function requestJSON(url, { signal } = {}) {
  const response = await fetch(url, {
    method: "GET",
    signal,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      accept: "application/json",
    },
  });
  if (!response.ok) {
    throw new Error(`Ошибка TMDB: ${response.status}`);
  }
  return response.json();
}


function normalizeMovie(movie) {
  const genre =
    movie.genre_ids
      ?.map((id) => GENRES[id])
      .find(Boolean) || "Другое";
  return {
    id: String(movie.id),
    title: movie.title || movie.original_title || "Без названия",
    description:
      movie.overview || "Описание фильма пока не добавлено.",
    imageUrl: movie.poster_path
      ? `${IMAGE_BASE}${movie.poster_path}`
      : "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=700",
    rating: movie.vote_average
      ? Number((movie.vote_average / 2).toFixed(1))
      : 0,
    reviewsCount: movie.vote_count || 0,
    genre,
    year: movie.release_date?.slice(0, 4) || "",
    price: 2500,
  };
}

export async function fetchMovies({ signal } = {}) {
  const data = await requestJSON(
    `${API_BASE}/discover/movie?language=ru-RU&sort_by=popularity.desc&page=1`,
    { signal }
  );
  if (!Array.isArray(data.results)) {
    throw new Error("TMDB вернул некорректный список фильмов");
  }
  return data.results.map(normalizeMovie);
}