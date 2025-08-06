import { configureStore } from "@reduxjs/toolkit";
import cartReucer from "./cartslice";

const appStore = configureStore({
  reducer: {
    cart: cartReucer,
  },
});

export default appStore;
