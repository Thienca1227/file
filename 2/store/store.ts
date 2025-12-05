import { configureStore } from '@reduxjs/toolkit';
// Khởi tạo Redux store và export kiểu RootState/AppDispatch để gõ chuẩn trong component
import transactionsReducer from './transactionsSlice';

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
