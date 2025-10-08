"use client"

import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useStore()

  const handleAddToCart = (productId: string) => {
    const product = wishlist.find((p) => p.id === productId)
    if (product) {
      addToCart(product)
    }
  }

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-md text-center">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Danh sách yêu thích trống</h1>
          <p className="text-muted-foreground mb-6">Bạn chưa thêm sản phẩm nào vào danh sách yêu thích</p>
          <Button asChild>
            <Link href="/">Khám phá sản phẩm</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Danh sách yêu thích</h1>
        <p className="text-muted-foreground">Bạn có {wishlist.length} sản phẩm trong danh sách yêu thích</p>
      </div>

      <div className="grid gap-4">
        {wishlist.map((product) => (
          <Card key={product.id}>
            <CardContent className="p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>

                <div className="flex-1 space-y-1">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{product.ageGroup}</span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">Còn {product.stock} sản phẩm</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 sm:ml-auto">
                  <span className="text-xl font-bold">{formatPrice(product.price)}</span>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleAddToCart(product.id)} disabled={product.stock === 0}>
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Thêm vào giỏ
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => removeFromWishlist(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
