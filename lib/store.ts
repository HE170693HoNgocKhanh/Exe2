"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  features: string[]
  ageGroup: string
  stock: number
}

export interface CartItem extends Product {
  quantity: number
}

export interface User {
  email: string
  name: string
  role: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  userEmail: string
  userName: string
  items: CartItem[]
  shippingInfo: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    district: string
    ward: string
    note: string
  }
  paymentMethod: string
  subtotal: number
  shipping: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
}

interface StoreState {
  user: User | null
  cart: CartItem[]
  wishlist: Product[]
  orders: Order[]
  products: Product[]
  setUser: (user: User | null) => void
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  addOrder: (order: Omit<Order, "id" | "orderNumber" | "createdAt">) => void
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  getUserOrders: (userId: string) => Order[]
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  deleteProduct: (productId: string) => void
  updateProduct: (productId: string, updates: Partial<Product>) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      cart: [],
      wishlist: [],
      orders: [],
      products: [],

      setUser: (user) => set({ user }),

      addToCart: (product) => {
        const cart = get().cart
        const existingItem = cart.find((item) => item.id === product.id)

        if (existingItem) {
          set({
            cart: cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)),
          })
        } else {
          set({ cart: [...cart, { ...product, quantity: 1 }] })
        }
      },

      removeFromCart: (productId) => {
        set({ cart: get().cart.filter((item) => item.id !== productId) })
      },

      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId)
        } else {
          set({
            cart: get().cart.map((item) => (item.id === productId ? { ...item, quantity } : item)),
          })
        }
      },

      clearCart: () => set({ cart: [] }),

      addToWishlist: (product) => {
        const wishlist = get().wishlist
        if (!wishlist.find((item) => item.id === product.id)) {
          set({ wishlist: [...wishlist, product] })
        }
      },

      removeFromWishlist: (productId) => {
        set({ wishlist: get().wishlist.filter((item) => item.id !== productId) })
      },

      isInWishlist: (productId) => {
        return get().wishlist.some((item) => item.id === productId)
      },

      addOrder: (orderData) => {
        const orders = get().orders
        const orderNumber = `ORD${Date.now()}`
        const newOrder: Order = {
          ...orderData,
          id: `order-${Date.now()}`,
          orderNumber,
          createdAt: new Date().toISOString(),
          status: "pending",
        }
        set({ orders: [newOrder, ...orders] })
      },

      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map((order) => (order.id === orderId ? { ...order, status } : order)),
        })
      },

      getUserOrders: (userId) => {
        return get().orders.filter((order) => order.userId === userId)
      },

      setProducts: (products) => set({ products }),

      addProduct: (product) => {
        set({ products: [...get().products, product] })
      },

      deleteProduct: (productId) => {
        set({ products: get().products.filter((p) => p.id !== productId) })
      },

      updateProduct: (productId, updates) => {
        set({
          products: get().products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
        })
      },
    }),
    {
      name: "safe-store",
    },
  ),
)
