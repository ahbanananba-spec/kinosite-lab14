import { Link } from "react-router-dom";
import { useCart } from "../Contexts/CartContext";
import EmptyState from "../Components/common/EmptyState";
import { formatCurrency, formatDate } from "../utils/helpers";

export default function OrdersPage() {
  const { orders } = useCart();

  return (
    <section className="orders-page">
      <h2>История заказов</h2>
      {orders.length === 0 ? (
        <EmptyState
          title="Заказов пока нет"
          message="Добавь билеты в корзину и оформи первый заказ."
          actionText="Выбрать фильм"
          actionTo="/movies"
        />
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-heading">
                <strong>{order.id}</strong>
                <time dateTime={order.date}>{formatDate(order.date)}</time>
              </div>
              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>{item.title} — {item.quantity} билет(а)</li>
                ))}
              </ul>
              <p>Итого: <strong>{formatCurrency(order.totalPrice)}</strong></p>
            </article>
          ))}
        </div>
      )}
      <p><Link to="/movies">Вернуться в каталог фильмов</Link></p>
    </section>
  );
}