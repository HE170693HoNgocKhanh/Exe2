"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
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
    ageRange: "13-19 tuổi",
  },
  {
    id: "elderly",
    name: "Người cao tuổi",
    description: "Thiết bị an toàn cho người già 60+",
    ageRange: "60+ tuổi",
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

    // Filter by category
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
      <section className="bg-gradient-to-b from-muted/50 to-background py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-4 text-balance">
              An toàn cho người thân yêu
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl mb-8 text-pretty">
              Thiết bị định vị GPS thông minh giúp bạn luôn biết vị trí của con em và người thân. Công nghệ hiện đại, dễ
              sử dụng, pin bền.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="rounded-lg bg-card p-4 shadow-sm">
                <div className="text-2xl font-bold">GPS</div>
                <div className="text-sm text-muted-foreground">Định vị chính xác</div>
              </div>
              <div className="rounded-lg bg-card p-4 shadow-sm">
                <div className="text-2xl font-bold">SOS</div>
                <div className="text-sm text-muted-foreground">Gọi khẩn cấp</div>
              </div>
              <div className="rounded-lg bg-card p-4 shadow-sm">
                <div className="text-2xl font-bold">IP67</div>
                <div className="text-sm text-muted-foreground">Chống nước</div>
              </div>
              <div className="rounded-lg bg-card p-4 shadow-sm">
                <div className="text-2xl font-bold">7 ngày</div>
                <div className="text-sm text-muted-foreground">Pin bền bỉ</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {searchQuery && (
            <div className="mt-6 rounded-lg bg-muted p-4">
              <p className="text-sm">
                Tìm thấy <span className="font-semibold">{filteredProducts.length}</span> sản phẩm cho từ khóa "
                <span className="font-semibold">{searchQuery}</span>"
              </p>
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-lg bg-destructive/10 border border-destructive p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center">
              <p className="text-lg text-muted-foreground">Đang tải sản phẩm...</p>
            </div>
          ) : (
            <>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filteredProducts.length === 0 && !error && (
                <div className="py-12 text-center">
                  <p className="text-lg text-muted-foreground">Không tìm thấy sản phẩm nào</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Tại sao chọn Safe?</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">An toàn tuyệt đối</h3>
              <p className="text-muted-foreground">
                Công nghệ định vị GPS chính xác, cảnh báo vùng an toàn, nút SOS khẩn cấp
              </p>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Dễ sử dụng</h3>
              <p className="text-muted-foreground">
                Giao diện thân thiện, dễ dàng theo dõi qua app điện thoại, phù hợp mọi lứa tuổi
              </p>
            </div>
            <div className="rounded-lg bg-card p-6 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Chăm sóc tận tâm</h3>
              <p className="text-muted-foreground">
                Bảo hành 12 tháng, hỗ trợ 24/7, đổi trả trong 7 ngày nếu không hài lòng
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
