import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store/store'
import type { Product } from '../../types/product'

export interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  items: CartItem[]
  isDrawerOpen: boolean
}

const STORAGE_KEY = 'mono_cart'

function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const initialState: CartState = {
  items: loadCartFromStorage(),
  isDrawerOpen: false,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>,
    ) {
      const { product, quantity = 1 } = action.payload
      const existing = state.items.find((item) => item.product.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        state.items.push({ product, quantity })
      }
      state.isDrawerOpen = true
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload,
      )
    },
    updateQuantity(
      state,
      action: PayloadAction<{ productId: number; quantity: number }>,
    ) {
      const { productId, quantity } = action.payload
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.product.id !== productId)
        return
      }
      const existing = state.items.find((item) => item.product.id === productId)
      if (existing) {
        existing.quantity = quantity
      }
    },
    clearCart(state) {
      state.items = []
    },
    openCartDrawer(state) {
      state.isDrawerOpen = true
    },
    closeCartDrawer(state) {
      state.isDrawerOpen = false
    },
    toggleCartDrawer(state) {
      state.isDrawerOpen = !state.isDrawerOpen
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  openCartDrawer,
  closeCartDrawer,
  toggleCartDrawer,
} = cartSlice.actions

export const selectCartItems = (state: RootState) => state.cart.items
export const selectIsCartDrawerOpen = (state: RootState) =>
  state.cart.isDrawerOpen
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartSubtotal = (state: RootState) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

export default cartSlice.reducer
