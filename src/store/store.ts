import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import ordersReducer from '../features/orders/ordersSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import { baseApi } from '../services/baseApi'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    orders: ordersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})

store.subscribe(() => {
  try {
    const state = store.getState()
    localStorage.setItem('mono_cart', JSON.stringify(state.cart.items))
    localStorage.setItem('mono_wishlist', JSON.stringify(state.wishlist.items))
    localStorage.setItem('mono_orders', JSON.stringify(state.orders.items))
  } catch {
    // Ignore storage quota or private-mode errors
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
