import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { cartSlice } from "../features/cart/cartSlice";
import { ownerSlice } from "../features/owner/ownerSlice";

export const store = configureStore({
  reducer: combineReducers({
    owner: ownerSlice.reducer,
    list: cartSlice.reducer,
  }),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      () => (next) => (action) => {
        console.log('Action dispatchée:', action)
        return next(action)
      }
    ),
})