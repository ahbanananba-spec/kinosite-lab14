import { formatCurrency } from "../../utils/helpers";

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <article className="cart-item">
      <img className="cart-image" src={item.imageUrl} alt={item.title} />
      <div className="cart-item-info">
        <h2>{item.title}</h2>
        <p>Цена билета: {formatCurrency(item.price)}</p>
        <p>Сумма: {formatCurrency(Number(item.price) * item.quantity)}</p>
        <div className="cart-controls">
          <button
            type="button"
            aria-label={`Уменьшить количество ${item.title}`}
            disabled={item.quantity <= 1}
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
          >−</button>
          <span>{item.quantity}</span>
          <button
            type="button"
            aria-label={`Увеличить количество ${item.title}`}
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
          >+</button>
          <button className="remove-button" onClick={() => onRemove(item.id)}>Удалить</button>
        </div>
      </div>
    </article>
  );
}