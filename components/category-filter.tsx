"use client"

import { Button } from "@/components/ui/button"

interface Category {
  id: string
  name: string
  description: string
  ageRange: string
}

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: string
  onSelectCategory: (categoryId: string) => void
}

export function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Danh mục sản phẩm</h2>
      <div className="flex flex-wrap gap-2">
        <Button variant={selectedCategory === "all" ? "default" : "outline"} onClick={() => onSelectCategory("all")}>
          Tất cả
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            onClick={() => onSelectCategory(category.id)}
          >
            {category.name}
            <span className="ml-2 text-xs opacity-70">({category.ageRange})</span>
          </Button>
        ))}
      </div>
    </div>
  )
}
