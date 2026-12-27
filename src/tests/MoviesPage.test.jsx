import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "../Contexts/ThemeContext";
import { CartProvider } from "../Contexts/CartContext";
import MoviesPage from "../pages/MoviesPage";
import { fetchMovies } from "../services/api";

vi.mock("../services/api", async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, fetchMovies: vi.fn() };
});

const sampleMovies = [
  {
    id: "movie-1",
    title: "Интерстеллар",
    description: "Космическое путешествие.",
    imageUrl: "https://example.com/interstellar.jpg",
    rating: 4.8,
    reviewsCount: 100,
    genre: "Фантастика",
    price: 2500,
    year: "2014",
  },
  {
    id: "movie-2",
    title: "Тёмный рыцарь",
    description: "История защитника Готэма.",
    imageUrl: "https://example.com/dark-knight.jpg",
    rating: 4.9,
    reviewsCount: 200,
    genre: "Боевик",
    price: 2200,
    year: "2008",
  },
];

function renderCatalog() {
  return render(
    <MemoryRouter initialEntries={["/movies"]}>
      <ThemeProvider>
        <CartProvider>
          <MoviesPage />
        </CartProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe("MoviesPage", () => {
  beforeEach(() => {
    localStorage.clear();
    fetchMovies.mockReset();
    fetchMovies.mockResolvedValue(sampleMovies);
  });

  it("открывает каталог и показывает фильмы, полученные из API", async () => {
    renderCatalog();

    expect(await screen.findByText("Интерстеллар")).toBeInTheDocument();
    expect(screen.getByText("Тёмный рыцарь")).toBeInTheDocument();
    expect(fetchMovies).toHaveBeenCalledTimes(1);
  });

  it("ищет фильм с использованием поля поиска", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByText("Интерстеллар");
    await user.type(screen.getByRole("searchbox", { name: "Поиск фильма" }), "Тёмный");

    await waitFor(() => {
      expect(screen.getByText("Тёмный рыцарь")).toBeInTheDocument();
      expect(screen.queryByText("Интерстеллар")).not.toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it("показывает empty state, когда поиск ничего не нашёл", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByText("Интерстеллар");
    await user.type(screen.getByRole("searchbox", { name: "Поиск фильма" }), "несуществующий фильм");

    expect(await screen.findByText("Фильмы не найдены")).toBeInTheDocument();
  });
});