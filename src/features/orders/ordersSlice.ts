import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store/store'
import type { CartItem } from '../cart/cartSlice'

export interface OrderCustomer {
  fullName: string
  email: string
  address: string
  city: string
  postalCode: string
  country: string
}

export interface OrderRecord {
  id: string
  createdAt: string
  customer: OrderCustomer
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
}

interface OrdersState {
  items: OrderRecord[]
}

const STORAGE_KEY = 'mono_orders'

function loadOrdersFromStorage(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const initialState: OrdersState = {
  items: loadOrdersFromStorage(),
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<OrderRecord>) {
      state.items.unshift(action.payload)
    },
    clearOrders(state) {
      state.items = []
    },
  },
})

export const { addOrder, clearOrders } = ordersSlice.actions

export const selectOrders = (state: RootState) => state.orders.items
export const selectOrderById = (orderId: string) => (state: RootState) =>
  state.orders.items.find((order) => order.id === orderId)

export default ordersSlice.reducer
