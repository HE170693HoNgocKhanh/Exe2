"use client"

import { Minus, Plus, ShoppingCart, Trash2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useStore()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  // ✅ Tính tổng tiền, phí ship, tổng cộng
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 0 ? 30000 : 0
  const total = subtotal + shipping

  const handleCheckout = () => router.push("/checkout")

  // ✅ Lọc theo tên sản phẩm hoặc tên mẫu (variant)
  const filteredCart = cart.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.selectedVariant?.name?.toLowerCase()?.includes(searchQuery.toLowerCase())
  )

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h1 className="text-2xl font-bold mb-2">Giỏ hàng trống</h1>
        <p className="text-muted-foreground mb-6">Bạn chưa có sản phẩm nào trong giỏ hàng</p>
        <Button asChild>
          <Link href="/">Mua sắm ngay</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-3xl font-bold text-green-800">Giỏ hàng của bạn</h1>

        {/* ✅ Ô tìm kiếm */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-700" />
          <Input
            type="search"
            placeholder="Tìm sản phẩm hoặc mẫu..."
            className="pl-10 border-green-300 focus:border-green-500 focus:ring-green-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* ✅ Nếu không có kết quả tìm kiếm */}
      {filteredCart.length === 0 ? (
        <p className="text-gray-500">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {filteredCart.map((item, index) => (
              <Card key={`${item.id}-${item.selectedVariant?.name || "default"}-${index}`}>
                <CardContent className="p-4">
                  <div className="flex flex-col gap-4 sm:flex-row">
                    {/* Hình ảnh sản phẩm */}
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={item.selectedVariant?.image || item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Thông tin sản phẩm */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          {item.selectedVariant && (
                            <p className="text-sm text-muted-foreground">
                              Mẫu: <span className="font-medium">{item.selectedVariant.name}</span>
                            </p>
                          )}
                          <p className="text-sm text-muted-foreground">{item.ageGroup}</p>
                        </div>

                        {/* Nút xóa */}
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            if (confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?")) {
                              removeFromCart(item.id, item.selectedVariant?.name)
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Số lượng + Tổng giá */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8 bg-transparent"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity - 1, item.selectedVariant?.name)
                            }
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center font-medium">{item.quantity}</span>
                          <Button
                            size="icon"
                            variant="outline"
                            className="h-8 w-8 bg-transparent"
                            onClick={() =>
                              updateCartQuantity(item.id, item.quantity + 1, item.selectedVariant?.name)
                            }
                            disabled={item.quantity >= (item.selectedVariant?.stock || item.stock)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>

                        <span className="text-lg font-bold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* ✅ Tổng kết đơn hàng */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle>Tổng đơn hàng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tạm tính</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phí vận chuyển</span>
                  <span className="font-medium">{formatPrice(shipping)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Tổng cộng</span>
                  <span className="font-bold text-green-700">{formatPrice(total)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-medium"
                  size="lg"
                  onClick={handleCheckout}
                >
                  Tiến hành thanh toán
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
