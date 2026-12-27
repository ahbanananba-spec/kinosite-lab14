import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../Contexts/CartContext";
import { useAuth } from "../Contexts/AuthContext";
import Button from "../Components/common/Button";
import CartList from "../Components/cart/CartList";
import { formatCurrency } from "../utils/helpers";
import EmptyState from "../Components/common/EmptyState";
export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    checkout,
    totalPrice,
  } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [completedOrder, setCompletedOrder] = useState(null);
  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    const order = checkout();
    if (order) setCompletedOrder(order);
  };
  return (
    <section className="cart-page">
      <h1 className="page-title">Корзина билетов</h1>
      {completedOrder && (
        <div className="order-success" role="status">
          <h2>Заказ оформлен!</h2>
          <p>Номер заказа: <strong>{completedOrder.id}</strong></p>
          <Link to="/profile/orders">Посмотреть мои заказы</Link>
        </div>
      )}
      {cartItems.length === 0 ? (
        <EmptyState
          title="Корзина пока пуста"
          message="Выбери фильм в каталоге и добавь билеты в корзину."
          actionText="Перейти в каталог"
          actionTo="/movies"
        />
      ) : (
        <>
          <CartList
            items={cartItems}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
          <div className="cart-summary">
            <h2>Итого: {formatCurrency(totalPrice)}</h2>
            <Button onClick={handleCheckout}>Оформить заказ</Button>
            <Button variant="outline" onClick={clearCart}>Очистить корзину</Button>
          </div>
          {!isAuthenticated && (
            <p className="cart-login-note">Для оформления заказа потребуется войти в аккаунт.</p>
          )}
        </>
      )}
    </section>
  );
}