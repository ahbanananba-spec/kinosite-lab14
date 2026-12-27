import CartItem from "./CartItem";

export default function CartList({ items, onRemove, onUpdateQuantity }) {
  return (
    <div className="cart-list">
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onRemove={onRemove}
          onUpdateQuantity={onUpdateQuantity}
        />
      ))}
    </div>
  );
}