import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../Contexts/AuthContext";
import { useCart } from "../../Contexts/CartContext";
import { useTheme } from "../../Contexts/ThemeContext";
import Button from "../common/Button";
export default function Header() {
  const { user, logout } = useAuth();
  const { totalCount, favoritesCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#e50914" : isDark ? "#fff" : "#222",
    textDecoration: isActive ? "underline" : "none",
    fontWeight: isActive ? 700 : 500,
    whiteSpace: "nowrap",
  });
  return (
    <header className="site-header">
      <Link className="brand-link" to="/" aria-label="KinoSite — главная">
        <span aria-hidden="true">🎬</span> KinoSite
      </Link>
      <nav className="site-nav" aria-label="Основная навигация">
        <NavLink to="/" end style={linkStyle}>Главная</NavLink>
        <NavLink to="/movies" style={linkStyle}>Фильмы</NavLink>
        <NavLink to="/favorites" style={linkStyle}>Избранное ({favoritesCount})</NavLink>
        <NavLink to="/cart" style={linkStyle}>Корзина ({totalCount})</NavLink>
      </nav>
      <div className="header-actions">
        <Button variant="outline" onClick={toggleTheme}>
          {isDark ? "☀️ Светлая" : "🌙 Тёмная"}
        </Button>

        {user ? (
          <>
            <Link className="header-profile-link" to="/profile">
              {user.name}
            </Link>
            <Button variant="secondary" onClick={logout}>Выйти</Button>
          </>
        ) : (
          <>
            <Link className="header-auth-link" to="/login">Войти</Link>
            <Link className="header-register-link" to="/register">Регистрация</Link>
          </>
        )}
      </div>
    </header>
  );
}