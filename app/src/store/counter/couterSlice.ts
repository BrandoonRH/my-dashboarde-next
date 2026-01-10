import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  count: number;
  isReady: boolean;
}

const initialState: CounterState = {
  count: 45,
  isReady: false,
};

const couterSlice = createSlice({
  name: "couter",
  initialState,
  reducers: {
    initCounterState: (state, action: PayloadAction<number>) => {
      if(state.isReady) return;
      state.count = action.payload;
      state.isReady = true;
    },
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    reset: (state, action: PayloadAction<number>) => {
      if (action.payload <= 0) action.payload = 0;
      state.count = action.payload;
    },
  },
});

export const {increment, decrement, reset, initCounterState} = couterSlice.actions;

export default couterSlice.reducer;
