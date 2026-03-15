import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchTables = createAsyncThunk('tables/fetchTables', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get('/tables');
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

const tableSlice = createSlice({
  name: 'tables',
  initialState: {
    tables: [],
    loading: false,
    error: null,
  },
  reducers: {
    updateTableStatusLocal: (state, action) => {
      const { tableId, status } = action.payload;
      const table = state.tables.find((t) => t.id === parseInt(tableId));
      if (table) {
        table.status = status;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTables.fulfilled, (state, action) => {
        state.tables = action.payload;
      });
  },
});

export const { updateTableStatusLocal } = tableSlice.actions;
export default tableSlice.reducer;
