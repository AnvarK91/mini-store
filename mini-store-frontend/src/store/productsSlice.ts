import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios'; 

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
}


export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await api.get<Product[]>('/products');
  return response.data;
});

//admins functions


export const createProduct = createAsyncThunk('products/createProduct', async (productData: Omit<Product, 'id'>) => {
  const response = await api.post<Product>('/products', productData);
  return response.data;
});


export const updateProduct = createAsyncThunk('products/updateProduct', async ({ id, data }: { id: number; data: Partial<Product> }) => {
  const response = await api.patch<Product>(`/products/${id}`, data);
  return response.data;
});

export const deleteProduct = createAsyncThunk('products/deleteProduct', async (id: number) => {
  await api.delete(`/products/${id}`);
  return id;
});

interface ProductsState {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
     
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки';
      })
      
     
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex(p => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      });
  },
});

export default productsSlice.reducer;