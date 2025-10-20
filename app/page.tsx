"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { ProductCard } from "@/components/product-card"
import { CategoryFilter } from "@/components/category-filter"
import { useStore } from "@/lib/store"

const categories = [
  {
    id: "kids",
    name: "Trẻ em",
    description: "Thiết bị định vị cho trẻ em 2-12 tuổi",
    ageRange: "2-12 tuổi",
  },
  {
    id: "teen",
    name: "Thanh thiếu niên",
    description: "Thiết bị thông minh cho teen 13-19 tuổi",
    ageRange: "12-19 tuổi",
  },

]

export default function HomePage() {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""
  const categoryParam = searchParams.get("category") || ""
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "all")
  const { products, setProducts } = useStore()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        console.log("[v0] Loading products from API...")
        const response = await fetch("/api/products")

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const contentType = response.headers.get("content-type")
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("Response is not JSON")
        }

        const data = await response.json()
        console.log("[v0] Products loaded:", data.products?.length || 0)
        setProducts(data.products || [])
        setError(null)
      } catch (error) {
        console.error("[v0] Failed to load products:", error)
        setError("Không thể tải sản phẩm. Vui lòng thử lại sau.")
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [setProducts])

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [categoryParam])

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (selectedCategory !== "all") {
      filtered = filtered.filter((product) => product.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.ageGroup.toLowerCase().includes(query),
      )
    }

    return filtered
  }, [products, selectedCategory, searchQuery])

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-green-50 to-white py-12 md:py-20 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            {/* Chữ chuyển động */}
            <motion.h1
              className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-4 text-green-800"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              An toàn cho người thân yêu 💚
            </motion.h1>

            <motion.p
              className="text-lg text-green-700 md:text-xl mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Thiết bị định vị GPS thông minh giúp bạn luôn biết vị trí của con em và người thân.  
              Công nghệ hiện đại, dễ sử dụng, pin bền.
            </motion.p>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-lg bg-green-100 p-4 shadow-sm text-green-900"
              >
                <div className="text-2xl font-bold">GPS</div>
                <div className="text-sm">Định vị chính xác</div>
              </motion.div>
              {/* <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-lg bg-green-100 p-4 shadow-sm text-green-900"
              >
                <div className="text-2xl font-bold"></div>
                <div className="text-sm">Gọi khẩn cấp</div>
              </motion.div> */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-lg bg-green-100 p-4 shadow-sm text-green-900"
              >
                <div className="text-2xl font-bold">IP67</div>
                <div className="text-sm">Chống nước</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-lg bg-green-100 p-4 shadow-sm text-green-900"
              >
                <div className="text-2xl font-bold">Hiệu năng</div>
                <div className="text-sm">Pin bền bỉ 12 tháng</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 relative">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          

          {searchQuery && (
            <div className="mt-6 rounded-lg bg-green-50 p-4 text-green-800 border border-green-200">
              <p className="text-sm">
                Tìm thấy <span className="font-semibold">{filteredProducts.length}</span> sản phẩm cho từ khóa "
                <span className="font-semibold">{searchQuery}</span>"
              </p>
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-lg bg-red-100 border border-red-400 p-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center text-green-700">Đang tải sản phẩm...</div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length === 0 && !error && (
                <div className="py-12 text-center text-green-700">Không tìm thấy sản phẩm nào</div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  )
}
