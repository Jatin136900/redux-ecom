import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchExchangeRate = createAsyncThunk(
  "exchange/fetchExchangeRate",
  async () => {
    const res = await axios.get(
      "https://api.exchangerate-api.com/v4/latest/USD"
    );
    return res.data.rates.INR;
  }
);

const exchangeSlice = createSlice({
  name: "exchange",
  initialState: {
    rate: 0,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchExchangeRate.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchExchangeRate.fulfilled, (state, action) => {
        state.loading = false;
        state.rate = action.payload;
      })
      .addCase(fetchExchangeRate.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch exchange rate";
      });
  },
});

export default exchangeSlice.reducer;
