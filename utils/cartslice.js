import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      // vanialla Redux => Do not mutate state
      // const newState = [...state];
      // newState.items.push(action.payload)
      // return newState

      // we have to  mutate the state here
      // Redux toolkit
      state.items.push(action.payload);
    },
    removeItem: (state, action) => {
      state.items.pop();
    },
    // originalstate = {items: ["pizza"]}
    clearCart: (state, action) => {
      // RTK says either mutate the existing state or return a new state
      state.items.length = 0; //this gives original state=[]
      // return { items: []}; this also works it will be replaced inside originalstate
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
