import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTheme } from "../../Contexts/ThemeContext";
import Container from "../Container";
import Header from "./Header";
import Footer from "./Footer";
export default function MainLayout() {
  const { theme } = useTheme();
  const location = useLocation();
  const isDark = theme === "dark";
  useEffect(() => {
    const path = location.pathname;
    const titles = {
      "/": "Главная",
      "/movies": "Фильмы",
      "/favorites": "Избранное",
      "/cart": "Корзина",
      "/login": "Вход",
      "/register": "Регистрация",
      "/profile": "Профиль",
      "/profile/orders": "Мои заказы",
      "/profile/settings": "Настройки профиля",
    };
    document.title = `${titles[path] || (path.startsWith("/movie/") ? "Фильм" : "KinoSite")} — KinoSite`;
  }, [location.pathname]);
  return (
    <div
      className="app-shell"
      style={{
        background: isDark ? "#0f0f0f" : "#f5f5f5",
        color: isDark ? "#fff" : "#222",
      }}
    >
      <Container>
        <Header />
      </Container>
      <Container>
        <main>
          <Outlet />
        </main>
      </Container>
      <Footer />
    </div>
  );
}