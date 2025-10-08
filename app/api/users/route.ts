import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"

const dbPath = path.join(process.cwd(), "data", "database.json")

function readDatabase() {
  try {
    console.log("[v0] Reading database from:", dbPath)
    const data = fs.readFileSync(dbPath, "utf-8")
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
    console.log("[v0] Writing database to:", dbPath)
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2))
    console.log("[v0] Database written successfully")
  } catch (error) {
    console.error("[v0] Error writing database:", error)
  }
}

export async function GET() {
  try {
    console.log("[v0] GET /api/users called")
    const db = readDatabase()
    console.log("[v0] Users count:", db.users?.length || 0)
    return NextResponse.json({ users: db.users || [] })
  } catch (error) {
    console.error("[v0] GET /api/users error:", error)
    return NextResponse.json({ error: "Failed to read users" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    console.log("[v0] POST /api/users called")
    const newUser = await request.json()
    const db = readDatabase()

    if (!db.users) {
      db.users = []
    }

    // Check if email already exists
    const existingUser = db.users.find((u: any) => u.email === newUser.email)
    if (existingUser) {
      console.log("[v0] Email already exists:", newUser.email)
      return NextResponse.json({ error: "Email already exists" }, { status: 400 })
    }

    const user = {
      id: `user-${Date.now()}`,
      ...newUser,
      role: "user",
      createdAt: new Date().toISOString(),
    }

    db.users.push(user)
    writeDatabase(db)

    console.log("[v0] User created:", user.id)
    return NextResponse.json({ user })
  } catch (error) {
    console.error("[v0] POST /api/users error:", error)
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    console.log("[v0] DELETE /api/users called")
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("id")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const db = readDatabase()
    const initialLength = db.users?.length || 0
    db.users = (db.users || []).filter((u: any) => u.id !== userId)

    if (db.users.length === initialLength) {
      console.log("[v0] User not found for deletion:", userId)
    }

    writeDatabase(db)

    console.log("[v0] User deleted:", userId)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] DELETE /api/users error:", error)
    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 })
  }
}
