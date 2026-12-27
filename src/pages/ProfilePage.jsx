import { useLocation } from "react-router-dom";
import { useAuth } from "../Contexts/AuthContext";
import { useCart } from "../Contexts/CartContext";
import CommonCard from "../Components/common/Card";

export default function ProfilePage() {
  const { user } = useAuth();

  const {
    totalCount,
    favoritesCount,
    orders,
  } = useCart();

  const location = useLocation();

  const registrationSuccess =
    location.state?.registrationSuccess;

  return (
    <div className="profile-content">

      {registrationSuccess && (
        <div
          className="order-success"
          role="status"
        >
          <strong>Регистрация прошла успешно!</strong>
          <p>
            Аккаунт создан. Теперь ты можешь
            пользоваться всеми возможностями KinoSite.
          </p>
        </div>
      )}

      <CommonCard>
        <h2>
          Добро пожаловать, {user?.name}!
        </h2>

        <p>
          Email: {user?.email}
        </p>

        <p>
          Любимый жанр:{" "}
          {user?.favoriteGenre || "Не указан"}
        </p>

        <p>
          Рассылка новостей:{" "}
          {user?.newsletter
            ? "Подключена"
            : "Отключена"}
        </p>
      </CommonCard>

      <div className="profile-stat-grid">

        <CommonCard>
          <strong>{favoritesCount}</strong>
          <span>Избранных фильмов</span>
        </CommonCard>

        <CommonCard>
          <strong>{totalCount}</strong>
          <span>Билетов в корзине</span>
        </CommonCard>

        <CommonCard>
          <strong>{orders.length}</strong>
          <span>Оформленных заказов</span>
        </CommonCard>

      </div>
    </div>
  );
}