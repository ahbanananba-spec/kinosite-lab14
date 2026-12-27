import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "../Contexts/ThemeContext";
import { AuthProvider } from "../Contexts/AuthContext";
import { CartProvider } from "../Contexts/CartContext";
import AppRoutes from "../routes/AppRoutes";

describe("Маршрутизация KinoSite", () => {
  beforeEach(() => localStorage.clear());

  it("показывает страницу 404 для неизвестного адреса", async () => {
    render(
      <MemoryRouter initialEntries={["/unknown-page"]}>
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <AppRoutes />
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(await screen.findByRole("heading", { name: /404 — Страница не найдена/i })).toBeInTheDocument();
  });
});