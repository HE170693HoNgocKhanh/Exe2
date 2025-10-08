"use client"

import { Heart, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore, type Product } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    setIsAddingToCart(true)
    addToCart(product)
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
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardContent className="p-0">
        <Link href={`/product/${product.id}`}>
          <div className="relative aspect-square overflow-hidden bg-muted cursor-pointer">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
            <Badge className="absolute left-2 top-2">{product.ageGroup}</Badge>
          </div>
        </Link>
        <Button
          size="icon"
          variant={inWishlist ? "default" : "secondary"}
          className="absolute right-2 top-2 h-8 w-8 z-10"
          onClick={handleToggleWishlist}
        >
          <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
        </Button>
        <div className="p-4">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-semibold text-lg mb-1 line-clamp-1 hover:text-primary cursor-pointer">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold">{formatPrice(product.price)}</span>
            <span className="text-sm text-muted-foreground">Còn {product.stock}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={handleAddToCart} disabled={isAddingToCart || product.stock === 0}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          {isAddingToCart ? "Đã thêm!" : product.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
        </Button>
      </CardFooter>
    </Card>
  )
}
