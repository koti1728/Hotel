import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchCategories = createAsyncThunk('menu/fetchCategories', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/menu/categories');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

export const fetchItems = createAsyncThunk('menu/fetchItems', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/menu/items');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    categories: [],
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default menuSlice.reducer;
