import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
// Slice quản lý Thu/Chi: định nghĩa thunks (GET/POST/PUT/DELETE) và state chung
import type { ApiTransaction, TransactionType } from '../types/transactions';

const BASE_URL = 'https://68e9be00f1eeb3f856e4c52d.mockapi.io/CuaHang'; // MockAPI endpoint

// GET danh sách
export const fetchTransactions = createAsyncThunk<ApiTransaction[]>('transactions/fetchAll', async () => {
  const res = await fetch(BASE_URL);
  const json = await res.json();
  return Array.isArray(json) ? json : [];
});

// POST thêm mới
export const addTransaction = createAsyncThunk<ApiTransaction, Omit<ApiTransaction, 'id'>>(
  'transactions/add',
  async (payload) => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await res.json()) as ApiTransaction;
  }
);

// PUT cập nhật
export const updateTransaction = createAsyncThunk<ApiTransaction, { id: string; data: Omit<ApiTransaction, 'id'> }>(
  'transactions/update',
  async ({ id, data }) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return (await res.json()) as ApiTransaction;
  }
);

// DELETE xóa theo id
export const deleteTransaction = createAsyncThunk<string, string>('transactions/delete', async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  return id;
});

type TransactionsState = {
  items: ApiTransaction[];
  loading: boolean;
  error: string | null;
};

const initialState: TransactionsState = {
  items: [],
  loading: false,
  error: null,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Gom xử lý pending/fulfilled/rejected cho từng thunk
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action: PayloadAction<ApiTransaction[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTransactions.rejected, (state) => {
        state.loading = false;
        state.error = 'Không thể tải dữ liệu';
      })
      .addCase(addTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTransaction.fulfilled, (state, action: PayloadAction<ApiTransaction>) => {
        state.loading = false;
        state.items = [action.payload, ...state.items];
      })
      .addCase(addTransaction.rejected, (state) => {
        state.loading = false;
        state.error = 'Không thể thêm dữ liệu';
      })
      .addCase(updateTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTransaction.fulfilled, (state, action: PayloadAction<ApiTransaction>) => {
        state.loading = false;
        state.items = state.items.map((t) => (t.id === action.payload.id ? action.payload : t));
      })
      .addCase(updateTransaction.rejected, (state) => {
        state.loading = false;
        state.error = 'Không thể cập nhật dữ liệu';
      })
      .addCase(deleteTransaction.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTransaction.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.items = state.items.filter((t) => t.id !== action.payload);
      })
      .addCase(deleteTransaction.rejected, (state) => {
        state.loading = false;
        state.error = 'Không thể xóa dữ liệu';
      });
  },
});

export default transactionsSlice.reducer;
