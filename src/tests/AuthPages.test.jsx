import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../Contexts/AuthContext";
import { CartProvider } from "../Contexts/CartContext";
import ProtectedRoute from "../routes/ProtectedRoute";
import RegisterPage from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import ProfileLayout from "../Components/layout/ProfileLayout";
import ProfilePage from "../pages/ProfilePage";

function TestRoutes({ initialPath = "/register" }) {
  return (
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/profile" element={<ProtectedRoute />}>
              <Route element={<ProfileLayout />}>
                <Route index element={<ProfilePage />} />
              </Route>
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe("Авторизация и профиль", () => {
  beforeEach(() => localStorage.clear());

  it("регистрирует пользователя через controlled form и открывает защищённый профиль", async () => {
    const user = userEvent.setup();
    render(<TestRoutes />);

    await user.type(screen.getByLabelText("Имя"), "Алия");
    await user.type(screen.getByLabelText("Email"), "aliya@example.com");
    await user.type(screen.getByLabelText("Пароль"), "secret123");
    await user.selectOptions(screen.getByLabelText("Любимый жанр"), "Драма");
    await user.click(screen.getByLabelText("Получать новости о премьерах фильмов"));
    await user.click(screen.getByRole("button", { name: "Зарегистрироваться" }));

    expect(await screen.findByText("Добро пожаловать, Алия!")).toBeInTheDocument();
    expect(localStorage.getItem("kinoAccounts")).toContain("aliya@example.com");
  });

  it("перенаправляет гостя со страницы профиля на страницу входа", async () => {
    render(<TestRoutes initialPath="/profile" />);

    expect(await screen.findByRole("heading", { name: "Вход в KinoSite" })).toBeInTheDocument();
  });

  it("позволяет войти с ранее зарегистрированными данными", async () => {
    localStorage.setItem("kinoAccounts", JSON.stringify([
      { name: "Алия", email: "aliya@example.com", password: "secret123", favoriteGenre: "Драма" },
    ]));
    const user = userEvent.setup();
    render(<TestRoutes initialPath="/login" />);

    await user.type(screen.getByLabelText("Email"), "aliya@example.com");
    await user.type(screen.getByLabelText("Пароль"), "secret123");
    await user.click(screen.getByRole("button", { name: "Войти" }));

    expect(await screen.findByText("Добро пожаловать, Алия!")).toBeInTheDocument();
  });
});