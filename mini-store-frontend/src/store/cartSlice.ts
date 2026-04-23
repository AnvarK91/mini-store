import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios'; 

export const fetchCart = createAsyncThunk('cart/fetchCart', async () => {
  const response = await api.get('/cart');
  return response.data;
});

export const addToCart = createAsyncThunk('cart/addToCart', async (productId: number) => {
  const response = await api.post('/cart', { productId, quantity: 1 });
  return response.data;
});

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (cartItemId: number) => {
  await api.delete(`/cart/${cartItemId}`);
  return cartItemId; 
});

export const checkoutCart = createAsyncThunk('cart/checkoutCart', async () => {
  const response = await api.post('/order/checkout');
  return response.data;
});

interface CartState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: CartState = {
  items: [],
  status: 'idle',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(addToCart.fulfilled, (state) => {
        state.status = 'idle';
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(checkoutCart.fulfilled, (state) => {
        state.items = [];
      });
  },
});

export default cartSlice.reducer;