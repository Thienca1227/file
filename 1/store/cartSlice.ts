import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = { id: string; name: string; price: number; qty: number };

type CartState = { items: CartItem[] };

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<{ id: string; name: string; price: number }>) {
      const { id, name, price } = action.payload;
      const found = state.items.find((i) => i.id === id);
      if (found) {
        found.qty += 1;
      } else {
        state.items.push({ id, name, price, qty: 1 });
      }
    },
    removeItem(state, action: PayloadAction<{ id: string }>) {
      const idx = state.items.findIndex((i) => i.id === action.payload.id);
      if (idx !== -1) state.items.splice(idx, 1);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, clear } = cartSlice.actions;
export default cartSlice.reducer;
