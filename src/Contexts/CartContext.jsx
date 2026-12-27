import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

const CartContext = createContext(null);

function readArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function createInitialCartState() {
  return {
    items: readArray("kinoCart"),
    orders: readArray("kinoOrders"),
  };
}

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find((item) => item.id === action.item.id);
      const items = existing
        ? state.items.map((item) =>
            item.id === action.item.id
              ? { ...item, quantity: item.quantity + action.quantity }
              : item
          )
        : [...state.items, { ...action.item, quantity: action.quantity }];
      return { ...state, items };
    }
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, quantity: action.quantity }
            : item
        ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "CHECKOUT":
      return {
        items: [],
        orders: [action.order, ...state.orders],
      };
    default:
      return state;
  }
}

function getFavoriteKey(movie) {
  if (typeof movie === "string") return `title:${movie}`;
  if (!movie) return null;
  return movie.id ? `id:${movie.id}` : `title:${movie.title}`;
}

function favoritesMatch(saved, movie) {
  if (typeof saved === "string") {
    return typeof movie === "string"
      ? saved === movie
      : saved === movie?.title;
  }
  if (typeof movie === "string") return saved?.title === movie;
  return saved?.id && movie?.id
    ? String(saved.id) === String(movie.id)
    : saved?.title === movie?.title;
}

export function CartProvider({ children }) {
  const [cartState, dispatch] = useReducer(cartReducer, undefined, createInitialCartState);
  const [favorites, setFavorites] = useState(() => readArray("kinoFavorites"));

  useEffect(() => {
    localStorage.setItem("kinoCart", JSON.stringify(cartState.items));
  }, [cartState.items]);

  useEffect(() => {
    localStorage.setItem("kinoOrders", JSON.stringify(cartState.orders));
  }, [cartState.orders]);

  useEffect(() => {
    localStorage.setItem("kinoFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToCart = useCallback((item, amount = 1) => {
    if (!item?.id) return;
    const quantity = Math.max(1, Math.floor(Number(amount) || 1));
    dispatch({ type: "ADD", item, quantity });
  }, []);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  const updateQuantity = useCallback((id, newQuantity) => {
    const quantity = Math.floor(Number(newQuantity));
    if (!Number.isFinite(quantity) || quantity < 1) return;
    dispatch({ type: "UPDATE_QUANTITY", id, quantity });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);

  const toggleFavorite = useCallback((movie) => {
    const key = getFavoriteKey(movie);
    if (!key) return;

    setFavorites((previous) => {
      const exists = previous.some((saved) => favoritesMatch(saved, movie));
      return exists
        ? previous.filter((saved) => !favoritesMatch(saved, movie))
        : [...previous, movie];
    });
  }, []);

  const isFavorite = useCallback(
    (movie) => favorites.some((saved) => favoritesMatch(saved, movie)),
    [favorites]
  );

  const totalCount = useMemo(
    () => cartState.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cartState.items]
  );

  const totalPrice = useMemo(
    () =>
      cartState.items.reduce(
        (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cartState.items]
  );

  const checkout = useCallback(() => {
    if (cartState.items.length === 0) return null;

    const order = {
      id: `KINO-${Date.now()}`,
      date: new Date().toISOString(),
      items: cartState.items,
      totalPrice,
    };

    dispatch({ type: "CHECKOUT", order });
    return order;
  }, [cartState.items, totalPrice]);

  const value = useMemo(
    () => ({
      cartItems: cartState.items,
      orders: cartState.orders,
      favorites,
      favoritesCount: favorites.length,
      toggleFavorite,
      isFavorite,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      checkout,
      totalCount,
      totalPrice,
    }),
    [
      cartState.items,
      cartState.orders,
      favorites,
      toggleFavorite,
      isFavorite,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      checkout,
      totalCount,
      totalPrice,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart должен использоваться внутри CartProvider");
  return context;
}