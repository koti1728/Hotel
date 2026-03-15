import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchActiveOrders = createAsyncThunk('orders/fetchActive', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/orders/active');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    activeOrders: [],
    cart: [],
    loading: false,
    error: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cart.find((i) => i.id === item.id && i.plateType === item.plateType);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({ ...item, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const { id, plateType } = action.payload;
      state.cart = state.cart.filter((i) => !(i.id === id && i.plateType === plateType));
    },
    updateCartQuantity: (state, action) => {
      const { id, plateType, quantity } = action.payload;
      const item = state.cart.find((i) => i.id === id && i.plateType === plateType);
      if (item) {
        item.quantity = quantity;
      }
    },
    clearCart: (state) => {
      state.cart = [];
    },
    addNewOrderLocal: (state, action) => {
      state.activeOrders.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveOrders.fulfilled, (state, action) => {
        state.activeOrders = action.payload;
      });
  },
});

export const { addToCart, removeFromCart, updateCartQuantity, clearCart, addNewOrderLocal } = orderSlice.actions;
export default orderSlice.reducer;
