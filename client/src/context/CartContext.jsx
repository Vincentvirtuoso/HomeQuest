import React, { createContext, useContext, useReducer, useEffect } from "react";

const CartContext = createContext();

const initialState = {
  items: [],
  savedForLater: [],
  coupon: null,
  discount: 0,
};

// --- Reducer ---
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  quantity: Math.min(item.quantity + 1, item.maxUnits || 1),
                }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            ...action.payload,
            quantity: 1,
            maxUnits: action.payload.units || 1,
          },
        ],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };

    case "INCREMENT_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, item.maxUnits || 1),
              }
            : item
        ),
      };

    case "DECREMENT_QUANTITY":
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: Math.max(item.quantity - 1, 0) }
              : item
          )
          .filter((i) => i.quantity > 0),
      };

    // 🏷️ Save item for later
    case "SAVE_FOR_LATER": {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return state;
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
        savedForLater: [...state.savedForLater, item],
      };
    }

    // ♻️ Restore saved item to cart
    case "RESTORE_TO_CART": {
      const savedItem = state.savedForLater.find(
        (i) => i.id === action.payload
      );
      if (!savedItem) return state;
      return {
        ...state,
        savedForLater: state.savedForLater.filter(
          (i) => i.id !== action.payload
        ),
        items: [...state.items, savedItem],
      };
    }

    // 🧾 Apply coupon logic
    case "APPLY_COUPON": {
      const { code } = action.payload;
      const coupons = {
        VIGILO10: 10,
        WELCOME20: 20,
        ESTATE5: 5,
      };
      const discount = coupons[code.toUpperCase()] || 0;
      return {
        ...state,
        coupon: discount ? code.toUpperCase() : null,
        discount,
      };
    }

    case "CLEAR_COUPON":
      return { ...state, coupon: null, discount: 0 };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
        savedForLater: [],
        coupon: null,
        discount: 0,
      };

    default:
      return state;
  }
};

// --- Provider ---
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    const saved = localStorage.getItem("vigilo_cart_state");
    return saved ? JSON.parse(saved) : initial;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("vigilo_cart_state", JSON.stringify(state));
  }, [state]);

  // --- Actions ---
  const addToCart = (item) => dispatch({ type: "ADD_TO_CART", payload: item });
  const removeFromCart = (id) =>
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  const incrementQuantity = (id) =>
    dispatch({ type: "INCREMENT_QUANTITY", payload: id });
  const decrementQuantity = (id) =>
    dispatch({ type: "DECREMENT_QUANTITY", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const saveForLater = (id) =>
    dispatch({ type: "SAVE_FOR_LATER", payload: id });
  const restoreToCart = (id) =>
    dispatch({ type: "RESTORE_TO_CART", payload: id });
  const applyCoupon = (code) =>
    dispatch({ type: "APPLY_COUPON", payload: { code } });
  const clearCoupon = () => dispatch({ type: "CLEAR_COUPON" });

  const subtotal = state.items.reduce(
    (acc, i) => acc + i.price * i.quantity,
    0
  );
  const total = subtotal - (subtotal * state.discount) / 100;
  const totalItems = state.items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        ...state,
        addToCart,
        removeFromCart,
        incrementQuantity,
        decrementQuantity,
        clearCart,
        saveForLater,
        restoreToCart,
        applyCoupon,
        clearCoupon,
        subtotal,
        total,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
