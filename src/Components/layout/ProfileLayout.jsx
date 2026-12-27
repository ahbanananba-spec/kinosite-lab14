import { NavLink, Outlet } from "react-router-dom";

export default function ProfileLayout() {
  return (
    <section className="profile-layout">
      <h1 className="page-title">Личный кабинет</h1>
      <nav className="profile-nav" aria-label="Разделы профиля">
        <NavLink to="/profile" end>Мой профиль</NavLink>
        <NavLink to="/profile/orders">Мои заказы</NavLink>
        <NavLink to="/profile/settings">Настройки</NavLink>
      </nav>
      <Outlet />
    </section>
  );
}