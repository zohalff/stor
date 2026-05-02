import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
};

const initialState = {
  cartItems: loadCart(),
  totalQuantity: 0,
  totalPrice: 0,
};

// helper function
const calculateTotals = (state) => {
  state.totalQuantity = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  state.totalPrice = state.cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  localStorage.setItem("cart", JSON.stringify(state.cartItems));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const exist = state.cartItems.find(
        (i) => i.id === item.id
      );

      if (exist) {
        exist.quantity += 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: 1,
        });
      }

      calculateTotals(state);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

      calculateTotals(state);
    },

    increaseQty: (state, action) => {
      const item = state.cartItems.find(
        (i) => i.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

      calculateTotals(state);
    },

    decreaseQty: (state, action) => {
      const item = state.cartItems.find(
        (i) => i.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      calculateTotals(state);
    },

    clearCart: (state) => {
      state.cartItems = [];
      calculateTotals(state);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;