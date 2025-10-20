"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowLeft, Heart, ShoppingCart, Shield, Truck, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useStore, type Product } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"
import productsData from "@/data/products.json"

interface Variant {
  name: string
  image: string
  price: number
  stock: number
}

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  // ✅ Lấy sản phẩm theo ID
  useEffect(() => {
    const foundProduct = productsData.products.find((p) => p.id === params.id)
    if (foundProduct) {
      setProduct(foundProduct as Product)
      if ((foundProduct as any).variants?.length > 0) {
        setSelectedVariant((foundProduct as any).variants[0])
      }
    }
  }, [params.id])

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-muted-foreground">Không tìm thấy sản phẩm</p>
      </div>
    )
  }

  const inWishlist = isInWishlist(product.id)

  // ✅ Thêm sản phẩm vào giỏ hàng (theo biến thể)
  const handleAddToCart = () => {
    if (!selectedVariant) return
    setIsAddingToCart(true)

    // Lặp theo số lượng (tăng quantity)
    for (let i = 0; i < quantity; i++) {
      addToCart({
        ...product,
        price: selectedVariant.price,
        stock: selectedVariant.stock,
        image: selectedVariant.image,
        variant: selectedVariant.name, // gán variant rõ ràng
      })
    }

    setTimeout(() => setIsAddingToCart(false), 500)
  }

  const handleToggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Quay lại
      </Button>

      <div className="grid gap-8 md:grid-cols-2">
        {/* 🖼️ Cột ảnh sản phẩm */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image
              src={selectedVariant?.image || product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Danh sách ảnh biến thể */}
          {(product as any).variants && (
            <div className="flex gap-3 mt-4 flex-wrap">
              {(product as any).variants.map((variant: Variant, index: number) => (
                <div
                  key={index}
                  className={`border-2 rounded-lg overflow-hidden cursor-pointer p-1 ${
                    selectedVariant?.name === variant.name
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                  onClick={() => setSelectedVariant(variant)}
                >
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    width={70}
                    height={70}
                    className="object-cover rounded-md"
                  />
                  <p className="text-xs text-center mt-1">{variant.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 🧾 Cột thông tin sản phẩm */}
        <div className="flex flex-col gap-6">
          <div>
            {product.category && <Badge className="mb-2">{product.category}</Badge>}
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

            {selectedVariant && (
              <p className="text-sm text-muted-foreground mb-1">
                Mẫu: <span className="font-medium">{selectedVariant.name}</span>
              </p>
            )}

            <p className="text-muted-foreground mb-4">{product.description}</p>

            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-4xl font-bold text-primary">
                {formatPrice(selectedVariant?.price || product.price)}
              </span>
              <span className="text-sm text-muted-foreground">
                Còn {selectedVariant?.stock ?? product.stock} sản phẩm
              </span>
            </div>
          </div>

          {/* 🌟 Tính năng nổi bật */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Tính năng nổi bật</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Shield className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* 🛒 Số lượng & hành động */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </Button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setQuantity(
                    Math.min(selectedVariant?.stock || product.stock, quantity + 1)
                  )
                }
                disabled={quantity >= (selectedVariant?.stock || product.stock)}
              >
                +
              </Button>
            </div>

            <Button
              className="flex-1"
              size="lg"
              onClick={handleAddToCart}
              disabled={isAddingToCart || (selectedVariant?.stock || product.stock) === 0}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {isAddingToCart ? "Đã thêm!" : "Thêm vào giỏ"}
            </Button>

            <Button
              size="lg"
              variant={inWishlist ? "default" : "outline"}
              onClick={handleToggleWishlist}
            >
              <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
            </Button>
          </div>

          {/* 🚚 Chính sách */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Truck className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold text-sm">Miễn phí vận chuyển</p>
                  <p className="text-xs text-muted-foreground">Đơn từ 500k</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold text-sm">Bảo hành 12 tháng</p>
                  <p className="text-xs text-muted-foreground">Chính hãng</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center gap-3 p-4">
                <RefreshCw className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold text-sm">Đổi trả 7 ngày</p>
                  <p className="text-xs text-muted-foreground">Miễn phí</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
