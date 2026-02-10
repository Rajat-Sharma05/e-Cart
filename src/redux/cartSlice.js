import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find(p => p.id === item.id);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        state.items.push({ ...item });
      }
      state.totalQuantity += item.quantity;
      state.totalPrice += item.price * item.quantity;
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        state.items = state.items.filter(i => i.id !== id);
        state.totalQuantity -= item.quantity;
        state.totalPrice -= item.price * item.quantity;
      }
    },
    increaseQuantity: (state, action) => {
      const id = action.payload;
      const existing = state.items.find(item => item.id === id);

      if (existing) {
        existing.quantity += 1;
        state.totalQuantity += 1;
        state.totalPrice += existing.price;
      }
    },
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existing = state.items.find(item => item.id === id);

      if (!existing) return;

      existing.quantity -= 1;
      state.totalQuantity -= 1;
      state.totalPrice -= existing.price;

      if (existing.quantity === 0) {
        state.items = state.items.filter(item => item.id !== id);
      }
    },
  },
});
export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;