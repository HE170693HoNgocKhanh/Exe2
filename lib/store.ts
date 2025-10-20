"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

// ----------------------
// 🧩 Kiểu dữ liệu
// ----------------------
export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  features: string[]
  stock: number
  variant?: string // Ví dụ: "Màu hồng", "Size M"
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

// ----------------------
// 🛍️ Store
// ----------------------
interface StoreState {
  user: User | null
  cart: CartItem[]
  wishlist: Product[]
  orders: Order[]
  products: Product[]

  setUser: (user: User | null) => void

  addToCart: (product: Product) => void
  removeFromCart: (productId: string, variant?: string) => void
  updateCartQuantity: (productId: string, quantity: number, variant?: string) => void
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

// ----------------------
// ⚙️ Tạo Store với Zustand
// ----------------------
export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      user: null,
      cart: [],
      wishlist: [],
      orders: [],
      products: [],

      setUser: (user) => set({ user }),

      // ✅ Thêm sản phẩm vào giỏ hàng (phân biệt theo variant)
      addToCart: (product) => {
        const cart = get().cart
        const existingItem = cart.find(
          (item) => item.id === product.id && item.variant === product.variant
        )

        if (existingItem) {
          // Nếu cùng id + variant → tăng số lượng, không vượt stock
          const updatedCart = cart.map((item) => {
            if (item.id === product.id && item.variant === product.variant) {
              const newQty = Math.min(item.quantity + 1, item.stock)
              return { ...item, quantity: newQty }
            }
            return item
          })
          set({ cart: updatedCart })
        } else {
          // Nếu khác variant hoặc chưa có, thêm mới
          set({
            cart: [
              ...cart,
              {
                ...product,
                quantity: 1,
              },
            ],
          })
        }
      },

      // ✅ Xóa sản phẩm (xét theo variant)
     removeFromCart: (productId, variant) => {
  set((state) => {
    // Nếu có variant → xóa đúng sản phẩm theo variant
    if (variant) {
      return {
        cart: state.cart.filter(
          (item) => !(item.id === productId && item.variant === variant)
        ),
      };
    }

    // Nếu không có variant → chỉ xóa 1 sản phẩm đầu tiên tìm thấy
    const index = state.cart.findIndex((item) => item.id === productId);
    if (index !== -1) {
      const updatedCart = [...state.cart];
      updatedCart.splice(index, 1); // xóa 1 item duy nhất
      return { cart: updatedCart };
    }

    return state;
  });
},


      // ✅ Cập nhật số lượng (xét theo variant)
      updateCartQuantity: (productId, quantity, variant) => {
  const cart = get().cart;

  // ✅ Nếu có variant → tìm theo id + variant
  let target = variant
    ? cart.find((item) => item.id === productId && item.variant === variant)
    : cart.find((item) => item.id === productId);

  if (!target) return;

  // ✅ Nếu số lượng <= 0 → xóa sản phẩm
  if (quantity <= 0) {
    get().removeFromCart(productId, variant);
  } 
  // ✅ Nếu số lượng hợp lệ → cập nhật
  else if (quantity <= target.stock) {
    set({
      cart: cart.map((item) => {
        // Có variant → match cả id + variant
        if (variant) {
          return item.id === productId && item.variant === variant
            ? { ...item, quantity }
            : item;
        }
        // Không có variant → chỉ match id
        return item.id === productId ? { ...item, quantity } : item;
      }),
    });
  }
},


      clearCart: () => set({ cart: [] }),

      // ❤️ Wishlist
      addToWishlist: (product) => {
        const wishlist = get().wishlist
        if (!wishlist.some((item) => item.id === product.id)) {
          set({ wishlist: [...wishlist, product] })
        }
      },
      removeFromWishlist: (productId) => {
        set({
          wishlist: get().wishlist.filter((item) => item.id !== productId),
        })
      },
      isInWishlist: (productId) =>
        get().wishlist.some((item) => item.id === productId),

      // 📦 Orders
      addOrder: (orderData) => {
        const orderNumber = `ORD-${Date.now()}`
        const newOrder: Order = {
          ...orderData,
          id: `order-${Date.now()}`,
          orderNumber,
          createdAt: new Date().toISOString(),
          status: "pending",
        }
        set({ orders: [newOrder, ...get().orders] })
      },

      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        })
      },

      getUserOrders: (userId) =>
        get().orders.filter((o) => o.userId === userId),

      // 🧾 Products
      setProducts: (products) => set({ products }),
      addProduct: (product) =>
        set({ products: [...get().products, product] }),
      deleteProduct: (productId) =>
        set({ products: get().products.filter((p) => p.id !== productId) }),
      updateProduct: (productId, updates) =>
        set({
          products: get().products.map((p) =>
            p.id === productId ? { ...p, ...updates } : p
          ),
        }),
    }),
    { name: "safe-store" }
  )
)
