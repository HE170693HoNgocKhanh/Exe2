import { type NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "data", "database.json")

function readDatabase() {
  try {
    console.log("[v0] Reading database from:", DB_PATH)
    const data = fs.readFileSync(DB_PATH, "utf-8")
    console.log("[v0] Database read successfully")
    return JSON.parse(data)
  } catch (error) {
    console.error("[v0] Error reading database:", error)
    return {
      users: [],
      products: [],
      orders: [],
    }
  }
}

function writeDatabase(data: any) {
  try {
    console.log("[v0] Writing database to:", DB_PATH)
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
    console.log("[v0] Database written successfully")
  } catch (error) {
    console.error("[v0] Error writing database:", error)
  }
}

// ✅ GET - Lấy danh sách sản phẩm (hỗ trợ tìm kiếm)
export async function GET(request: NextRequest) {
  try {
    console.log("[v0] GET /api/products called")
    const db = readDatabase()
    console.log("[v0] Products count:", db.products?.length || 0)

    // 🔍 Lấy từ khóa tìm kiếm (nếu có)
    const { searchParams } = new URL(request.url)
    const searchQuery = searchParams.get("search")?.toLowerCase() || ""

    let filteredProducts = db.products || []

    // Nếu có từ khóa thì lọc sản phẩm
    if (searchQuery) {
      filteredProducts = filteredProducts.filter((p: any) =>
        p.name?.toLowerCase().includes(searchQuery)
      )
      console.log(`[v0] Filtered ${filteredProducts.length} products for search: "${searchQuery}"`)
    }

    return NextResponse.json({ products: filteredProducts })
  } catch (error) {
    console.error("[v0] GET /api/products error:", error)
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 })
  }
}

// POST - Thêm sản phẩm mới
export async function POST(request: NextRequest) {
  try {
    console.log("[v0] POST /api/products called")
    const product = await request.json()
    const db = readDatabase()

    if (!db.products) db.products = []

    if (!product.id) product.id = `product-${Date.now()}`

    db.products.push(product)
    writeDatabase(db)

    console.log("[v0] Product added:", product.id)
    return NextResponse.json({ success: true, product })
  } catch (error) {
    console.error("[v0] POST /api/products error:", error)
    return NextResponse.json({ error: "Failed to add product" }, { status: 500 })
  }
}

// PUT - Cập nhật sản phẩm
export async function PUT(request: NextRequest) {
  try {
    console.log("[v0] PUT /api/products called")
    const { id, ...updates } = await request.json()
    const db = readDatabase()

    const productIndex = db.products.findIndex((p: any) => p.id === id)
    if (productIndex === -1) {
      console.log("[v0] Product not found:", id)
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    db.products[productIndex] = { ...db.products[productIndex], ...updates }
    writeDatabase(db)

    console.log("[v0] Product updated:", id)
    return NextResponse.json({ success: true, product: db.products[productIndex] })
  } catch (error) {
    console.error("[v0] PUT /api/products error:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

// DELETE - Xóa sản phẩm
export async function DELETE(request: NextRequest) {
  try {
    console.log("[v0] DELETE /api/products called")
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "Product ID is required" }, { status: 400 })
    }

    const db = readDatabase()
    const initialLength = db.products.length
    db.products = db.products.filter((p: any) => p.id !== id)

    if (db.products.length === initialLength) {
      console.log("[v0] Product not found for deletion:", id)
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    writeDatabase(db)

    console.log("[v0] Product deleted:", id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] DELETE /api/products error:", error)
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
