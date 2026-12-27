import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "../Contexts/CartContext";
import MovieDetailPage from "../pages/MovieDetailPage";
import { fetchMovies } from "../services/api";

vi.mock("../services/api", async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, fetchMovies: vi.fn() };
});

const movie = {
  id: "movie-1",
  title: "Интерстеллар",
  description: "Путешествие сквозь космос.",
  imageUrl: "https://example.com/movie.jpg",
  rating: 4.8,
  reviewsCount: 100,
  genre: "Фантастика",
  price: 2500,
  year: "2014",
};

function renderDetails(id = "movie-1") {
  return render(
    <MemoryRouter initialEntries={[`/movie/${id}`]}>
      <CartProvider>
        <Routes>
          <Route path="/movie/:id" element={<MovieDetailPage />} />
        </Routes>
      </CartProvider>
    </MemoryRouter>
  );
}

describe("MovieDetailPage", () => {
  beforeEach(() => {
    localStorage.clear();
    fetchMovies.mockReset();
    fetchMovies.mockResolvedValue([movie]);
  });

  it("получает id через useParams и показывает страницу фильма", async () => {
    renderDetails();

    expect(await screen.findByRole("heading", { name: "Интерстеллар" })).toBeInTheDocument();
    expect(screen.getByText("Путешествие сквозь космос.")).toBeInTheDocument();
  });

  it("показывает сообщение, если фильма с таким id нет", async () => {
    renderDetails("missing-id");

    expect(await screen.findByText("Фильм не найден")).toBeInTheDocument();
  });
});