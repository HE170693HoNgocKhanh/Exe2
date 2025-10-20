"use client"

import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, ShoppingCart, Heart, User, LogOut, Package, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useStore } from "@/lib/store"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// ✅ Khai báo kiểu dữ liệu sản phẩm
interface Product {
  id: string
  name: string
  price?: number
  image?: string
  slug?: string
}

// ✅ Header Component
export function Header() {
  const { user, cart, wishlist, setUser } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState<Product[]>([])
  const [isDropdownVisible, setIsDropdownVisible] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  // ✅ Fetch sản phẩm từ API và lọc theo từ khóa
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSuggestions([])
      return
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products")
        const data = await res.json()
        if (data.products) {
          const filtered = data.products.filter((p: Product) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          setSuggestions(filtered.slice(0, 5)) // Hiển thị tối đa 5 gợi ý
          setIsDropdownVisible(true)
        }
      } catch (error) {
        console.error("Lỗi khi tải sản phẩm:", error)
      }
    }

    fetchProducts()
  }, [searchQuery])

  // ✅ Click ra ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownVisible(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // ✅ Xử lý tìm kiếm (Enter)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery)}`)
      setIsDropdownVisible(false)
    }
  }

  // ✅ Đăng xuất
  const handleLogout = () => {
    setUser(null)
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-green-300 bg-[#d4f5c0] text-green-900 backdrop-blur supports-[backdrop-filter]:bg-[#d4f5c0]/80">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* ✅ LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-auto items-center justify-center">
              <Image
                src="/logo.png"
                alt="Blinko Logo"
                width={120}
                height={40}
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* ✅ Thanh tìm kiếm */}
          <div className="relative hidden flex-1 max-w-md md:block" ref={dropdownRef}>
            <form onSubmit={handleSearch}>
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-700" />
                <Input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="pl-10 border-green-300 focus:border-green-500 focus:ring-green-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (suggestions.length > 0) setIsDropdownVisible(true)
                  }}
                />
              </div>
            </form>

            {/* ✅ Dropdown gợi ý sản phẩm */}
            {isDropdownVisible && suggestions.length > 0 && (
              <div className="absolute mt-2 w-full rounded-lg border border-green-200 bg-white shadow-md z-50">
                {suggestions.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.id}`}
                    className="flex items-center gap-3 p-2 hover:bg-green-100 transition"
                    onClick={() => setIsDropdownVisible(false)}
                  >
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={40}
                      height={40}
                      className="rounded object-cover"
                    />
                    <span className="text-green-900">{product.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* ✅ Nút bên phải */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-green-800 hover:bg-green-200" asChild>
              <Link href="/about">
                <Info className="h-5 w-5" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="relative text-green-800 hover:bg-green-200" asChild>
              <Link href="/wishlist">
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="relative text-green-800 hover:bg-green-200" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs text-white">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
            </Button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-green-800 hover:bg-green-200">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-green-50 border-green-200">
                  <DropdownMenuItem disabled>
                    <span className="font-medium text-green-800">{user.name}</span>
                  </DropdownMenuItem>
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="cursor-pointer text-green-700 hover:text-green-900">
                        <Package className="mr-2 h-4 w-4" />
                        Quản lý hệ thống
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={handleLogout} className="text-green-700 hover:text-green-900">
                    <LogOut className="mr-2 h-4 w-4" />
                    Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild className="bg-green-500 hover:bg-green-600 text-white font-medium">
                <Link href="/login">Đăng nhập</Link>
              </Button>
            )}
          </div>
        </div>

        {/* ✅ Thanh tìm kiếm cho mobile */}
        <form onSubmit={handleSearch} className="pb-4 md:hidden relative" >
          <div className="relative w-full" ref={dropdownRef}>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-700" />
            <Input
              type="search"
              placeholder="Tìm kiếm sản phẩm..."
              className="pl-10 border-green-300 focus:border-green-500 focus:ring-green-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>
      </div>
    </header>
  )
}
