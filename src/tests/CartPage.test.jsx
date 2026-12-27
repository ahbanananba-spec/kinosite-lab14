import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../Contexts/AuthContext";
import { CartProvider, useCart } from "../Contexts/CartContext";
import CartPage from "../pages/CartPage";
import LoginPage from "../pages/LoginPage";
const cartMovie = {
  id: "movie-1",
  title: "Интерстеллар",
  imageUrl: "https://example.com/movie.jpg",
  price: 2500,
};
function CartTestContent() {
  const { addToCart } = useCart();
  return (
      <>
      <button type="button" onClick={() => addToCart(cartMovie, 2)}>
        Добавить тестовый фильм
      </button>
      <CartPage />
    </>
  );
}
function renderCart(initialPath = "/cart") {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/cart" element={<CartTestContent />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("CartPage", () => {
  beforeEach(() => localStorage.clear());
  it("добавляет фильм в корзину, считает стоимость и позволяет удалить его", async () => {
    const user = userEvent.setup();
    renderCart();
    await user.click(screen.getByRole("button", { name: "Добавить тестовый фильм" }));
    expect(screen.getByRole("heading", { name: "Интерстеллар" })).toBeInTheDocument();
    expect(screen.getByText(/Итого: 5/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Удалить" }));
    expect(screen.getByText("Корзина пока пуста")).toBeInTheDocument();
  });
  it("неавторизованного пользователя перенаправляет ко входу для оформления заказа", async () => {
    localStorage.setItem("kinoCart", JSON.stringify([{ ...cartMovie, quantity: 1 }]));
    const user = userEvent.setup();
    renderCart();
    await user.click(screen.getByRole("button", { name: "Оформить заказ" }));
    expect(await screen.findByRole("heading", { name: "Вход в KinoSite" })).toBeInTheDocument();
  });
  it("оформляет заказ для авторизованного пользователя", async () => {
    localStorage.setItem("kinoUser", JSON.stringify({
      name: "Алия",
      email: "aliya@example.com",
      favoriteGenre: "Драма",
      isLoggedIn: true,
    }));
    localStorage.setItem("kinoCart", JSON.stringify([{ ...cartMovie, quantity: 1 }]));
    const user = userEvent.setup();
    renderCart();

    await user.click(screen.getByRole("button", { name: "Оформить заказ" }));
    expect(await screen.findByText("Заказ оформлен!")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("kinoOrders"))).toHaveLength(1);
  });

});