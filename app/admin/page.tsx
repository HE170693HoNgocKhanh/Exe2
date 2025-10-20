"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useStore, type Product, type Order } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { Trash2, Plus, Package, ShoppingBag, Users, DollarSign, Calendar } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import Image from "next/image"

interface DatabaseUser {
  id: string
  email: string
  name: string
  role: string
  createdAt: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const { user, products, setProducts, orders, updateOrderStatus } = useStore()
  const { toast } = useToast()
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: "",
    category: "kids",
    price: 0,
    image: "/placeholder.svg?height=400&width=400",
    description: "",
    features: [],
    ageGroup: "",
    stock: 0,
  })
  const [featureInput, setFeatureInput] = useState("")

  const [dbUsers, setDbUsers] = useState<DatabaseUser[]>([])
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [loadingProducts, setLoadingProducts] = useState(true)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
      return
    }

    loadProducts()
    loadUsers()
  }, [user, router])

  const loadProducts = async () => {
    try {
      const response = await fetch("/api/products")
      const data = await response.json()
      setProducts(data.products)
    } catch (error) {
      console.error("Failed to load products:", error)
      toast({
        title: "Lỗi",
        description: "Không thể tải danh sách sản phẩm.",
        variant: "destructive",
      })
    } finally {
      setLoadingProducts(false)
    }
  }

  const loadUsers = async () => {
    try {
      const response = await fetch("/api/users")
      const data = await response.json()
      setDbUsers(data.users)
    } catch (error) {
      console.error("Failed to load users:", error)
      toast({
        title: "Lỗi",
        description: "Không thể tải danh sách người dùng.",
        variant: "destructive",
      })
    } finally {
      setLoadingUsers(false)
    }
  }

  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/users?id=${userId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        toast({
          title: "Thành công",
          description: "Đã xóa tài khoản người dùng.",
        })
        loadUsers()
      } else {
        toast({
          title: "Lỗi",
          description: "Không thể xóa tài khoản.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to delete user:", error)
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi kết nối.",
        variant: "destructive",
      })
    }
  }

  if (!user || user.role !== "admin") {
    return null
  }

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.description) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng điền đầy đủ tên, giá và mô tả sản phẩm.",
        variant: "destructive",
      })
      return
    }

    const product: Product = {
      id: `product-${Date.now()}`,
      name: newProduct.name!,
      category: newProduct.category!,
      price: newProduct.price!,
      image: newProduct.image!,
      description: newProduct.description!,
      features: newProduct.features || [],
      ageGroup: newProduct.ageGroup!,
      stock: newProduct.stock!,
    }

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      })

      if (response.ok) {
        await loadProducts()
        setIsAddDialogOpen(false)
        setNewProduct({
          name: "",
          category: "kids",
          price: 0,
          image: "/placeholder.svg?height=400&width=400",
          description: "",
          features: [],
          ageGroup: "",
          stock: 0,
        })
        setFeatureInput("")
        toast({
          title: "Thành công",
          description: "Đã thêm sản phẩm mới.",
        })
      } else {
        toast({
          title: "Lỗi",
          description: "Không thể thêm sản phẩm.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to add product:", error)
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi kết nối.",
        variant: "destructive",
      })
    }
  }

  const handleDeleteProduct = async (productId: string) => {
    try {
      const response = await fetch(`/api/products?id=${productId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        await loadProducts()
        toast({
          title: "Thành công",
          description: "Đã xóa sản phẩm.",
        })
      } else {
        toast({
          title: "Lỗi",
          description: "Không thể xóa sản phẩm.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Failed to delete product:", error)
      toast({
        title: "Lỗi",
        description: "Đã xảy ra lỗi kết nối.",
        variant: "destructive",
      })
    }
  }

  const handleAddFeature = () => {
    if (featureInput.trim()) {
      setNewProduct({
        ...newProduct,
        features: [...(newProduct.features || []), featureInput.trim()],
      })
      setFeatureInput("")
    }
  }

  const handleRemoveFeature = (index: number) => {
    setNewProduct({
      ...newProduct,
      features: newProduct.features?.filter((_, i) => i !== index),
    })
  }

  // 👇 THAY ĐỔI 1: Lọc các đơn hàng đã giao thành công
  const completedOrders = orders.filter((order) => order.status === "delivered");

  // 👇 THAY ĐỔI 2: Chỉ tính tổng doanh thu từ các đơn đã giao
  const totalRevenue = completedOrders.reduce((sum, order) => sum + order.total, 0)
  const pendingOrders = orders.filter((o) => o.status === "pending").length

  // 👇 THAY ĐỔI 3: Chỉ tính doanh thu theo ngày từ các đơn đã giao
  const revenueByDate = completedOrders.reduce(
    (acc, order) => {
      const date = new Date(order.createdAt).toLocaleDateString("vi-VN")
      if (!acc[date]) {
        acc[date] = 0
      }
      acc[date] += order.total
      return acc
    },
    {} as Record<string, number>,
  )

  const sortedRevenueDates = Object.entries(revenueByDate).sort((a, b) => {
    // Sắp xếp ngày tháng cho đúng, cần chuyển đổi "dd/mm/yyyy" sang format Date
    const dateA = a[0].split("/").reverse().join("-")
    const dateB = b[0].split("/").reverse().join("-")
    return new Date(dateB).getTime() - new Date(dateA).getTime()
  })

  const getStatusBadge = (status: Order["status"]) => {
    const variants: Record<Order["status"], string> = {
      pending: "bg-yellow-500",
      processing: "bg-blue-500",
      shipped: "bg-purple-500",
      delivered: "bg-green-500",
      cancelled: "bg-red-500",
    }
    const labels: Record<Order["status"], string> = {
      pending: "Chờ xử lý",
      processing: "Đang xử lý",
      shipped: "Đang giao",
      delivered: "Đã giao",
      cancelled: "Đã hủy",
    }
    return <Badge className={variants[status]}>{labels[status]}</Badge>
  }

  const categoryLabels: Record<string, string> = {
    kids: "Trẻ em",
    teen: "Thanh thiếu niên",
    elderly: "Người cao tuổi",
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Quản lý sản phẩm, đơn hàng và tài khoản</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng sản phẩm</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đơn hàng chờ</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng tài khoản</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dbUsers.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doanh thu</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {/* Thẻ này giờ sẽ hiển thị totalRevenue đã được tính toán lại */}
            <div className="text-2xl font-bold">{formatPrice(totalRevenue)}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="products" className="space-y-4">
        <TabsList>
          <TabsTrigger value="products">Quản lý sản phẩm</TabsTrigger>
          <TabsTrigger value="orders">Quản lý đơn hàng</TabsTrigger>
          <TabsTrigger value="users">Quản lý tài khoản</TabsTrigger>
          <TabsTrigger value="revenue">Thống kê doanh thu</TabsTrigger>
        </TabsList>

        {/* =================================== */}
        {/* TAB QUẢN LÝ SẢN PHẨM */}
        {/* =================================== */}
        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Danh sách sản phẩm</CardTitle>
                  <CardDescription>Quản lý tất cả sản phẩm trong hệ thống</CardDescription>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Thêm sản phẩm
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Thêm sản phẩm mới</DialogTitle>
                      <DialogDescription>Điền thông tin sản phẩm mới vào form bên dưới</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {/* Form thêm sản phẩm (không đổi) */}
                      <div className="grid gap-2">
                        <Label htmlFor="name">Tên sản phẩm</Label>
                        <Input
                          id="name"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="category">Danh mục</Label>
                        <Select
                          value={newProduct.category}
                          onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="kids">Trẻ em</SelectItem>
                            <SelectItem value="teen">Thanh thiếu niên</SelectItem>
                            <SelectItem value="elderly">Người cao tuổi</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="ageGroup">Độ tuổi</Label>
                        <Input
                          id="ageGroup"
                          placeholder="VD: 4-12 tuổi"
                          value={newProduct.ageGroup}
                          onChange={(e) => setNewProduct({ ...newProduct, ageGroup: e.target.value })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="price">Giá (VNĐ)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="stock">Số lượng</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="description">Mô tả</Label>
                        <Input
                          id="description"
                          value={newProduct.description}
                          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="image">URL hình ảnh</Label>
                        <Input
                          id="image"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label>Tính năng</Label>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Nhập tính năng"
                            value={featureInput}
                            onChange={(e) => setFeatureInput(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddFeature())}
                          />
                          <Button type="button" onClick={handleAddFeature}>
                            Thêm
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {newProduct.features?.map((feature, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="cursor-pointer"
                              onClick={() => handleRemoveFeature(index)}
                            >
                              {feature} ×
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleAddProduct}>Thêm sản phẩm</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {loadingProducts ? (
                <p className="text-center text-muted-foreground py-8">Đang tải...</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Hình ảnh</TableHead>
                      <TableHead>Tên sản phẩm</TableHead>
                      <TableHead>Danh mục</TableHead>
                      <TableHead>Độ tuổi</TableHead>
                      <TableHead>Giá</TableHead>
                      <TableHead>Tồn kho</TableHead>
                      <TableHead>Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="relative h-12 w-12">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover rounded"
                            />
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{product.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{categoryLabels[product.category] || product.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{product.ageGroup}</Badge>
                        </TableCell>
                        <TableCell>{formatPrice(product.price)}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          {/* SỬ DỤNG ALERTDIALOG CHO NÚT XÓA */}
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="destructive" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Bạn có chắc chắn?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Hành động này không thể hoàn tác. Sản phẩm "{product.name}" sẽ bị xóa vĩnh viễn.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Hủy</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteProduct(product.id)}>
                                  Xác nhận Xóa
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* =================================== */}
        {/* TAB QUẢN LÝ ĐƠN HÀNG */}
        {/* =================================== */}
        <TabsContent value="orders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Danh sách đơn hàng</CardTitle>
              <CardDescription>Xem và quản lý tất cả đơn hàng</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">Chưa có đơn hàng nào</p>
                ) : (
                  orders.map((order) => (
                    <Card key={order.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-lg">Đơn hàng #{order.orderNumber}</CardTitle>
                            <CardDescription>{new Date(order.createdAt).toLocaleString("vi-VN")}</CardDescription>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Khách hàng:</span>
                            <span className="font-medium">{order.userName}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Email:</span>
                            <span>{order.userEmail}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Số điện thoại:</span>
                            <span>{order.shippingInfo.phone}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Địa chỉ:</span>
                            <span className="text-right">
                              {order.shippingInfo.address}, {order.shippingInfo.ward}, {order.shippingInfo.district},{" "}
                              {order.shippingInfo.city}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Thanh toán:</span>
                            <span>{order.paymentMethod === "cod" ? "COD" : "Chuyển khoản"}</span>
                          </div>
                        </div>

                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-2">Sản phẩm:</h4>
                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex justify-between text-sm">
                                <span>
                                  {item.name} x {item.quantity}
                                </span>
                                <span>{formatPrice(item.price * item.quantity)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-t pt-4 space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Tạm tính:</span>
                            <span>{formatPrice(order.subtotal)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Phí vận chuyển:</span>
                            <span>{formatPrice(order.shipping)}</span>
                          </div>
                          <div className="flex justify-between font-bold">
                            <span>Tổng cộng:</span>
                            <span className="text-primary">{formatPrice(order.total)}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Select
                            value={order.status}
                            onValueChange={(value) => updateOrderStatus(order.id, value as Order["status"])}
                          >
                            <SelectTrigger className="flex-1">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Chờ xử lý</SelectItem>
                              <SelectItem value="processing">Đang xử lý</SelectItem>
                              <SelectItem value="shipped">Đang giao</SelectItem>
                              <SelectItem value="delivered">Đã giao</SelectItem>
                              <SelectItem value="cancelled">Đã hủy</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* =================================== */}
        {/* TAB QUẢN LÝ TÀI KHOẢN */}
        {/* =================================== */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quản lý tài khoản</CardTitle>
              <CardDescription>Xem và quản lý tất cả tài khoản người dùng</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingUsers ? (
                <p className="text-center text-muted-foreground py-8">Đang tải...</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tên</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Vai trò</TableHead>
                      <TableHead>Ngày tạo</TableHead>
                      <TableHead>Thao tác</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dbUsers.map((dbUser) => (
                      <TableRow key={dbUser.id}>
                        <TableCell className="font-medium">{dbUser.name}</TableCell>
                        <TableCell>{dbUser.email}</TableCell>
                        <TableCell>
                          <Badge variant={dbUser.role === "admin" ? "default" : "secondary"}>
                            {dbUser.role === "admin" ? "Admin" : "User"}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(dbUser.createdAt).toLocaleDateString("vi-VN")}</TableCell>
                        <TableCell>
                          {dbUser.role !== "admin" && (
                            /* SỬ DỤNG ALERTDIALOG CHO NÚT XÓA */
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Bạn có chắc chắn?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Hành động này không thể hoàn tác. Tài khoản "{dbUser.email}" sẽ bị xóa vĩnh viễn.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Hủy</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDeleteUser(dbUser.id)}>
                                    Xác nhận Xóa
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* =================================== */}
        {/* TAB THỐNG KÊ DOANH THU */}
        {/* =================================== */}
        <TabsContent value="revenue" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <div>
                  <CardTitle>Thống kê doanh thu theo ngày</CardTitle>
                  <CardDescription>Xem doanh thu chi tiết từng ngày (chỉ tính đơn đã giao)</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {sortedRevenueDates.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">Chưa có dữ liệu doanh thu (chưa có đơn nào được giao)</p>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-lg bg-primary/10 p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Tổng doanh thu (đã giao):</span>
                      <span className="text-2xl font-bold text-primary">{formatPrice(totalRevenue)}</span>
                    </div>
                  </div>

                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ngày</TableHead>
                        <TableHead>Số đơn (đã giao)</TableHead>
                        <TableHead className="text-right">Doanh thu</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedRevenueDates.map(([date, revenue]) => {
                        // 👇 THAY ĐỔI 4: Chỉ lọc số đơn đã giao thành công trong ngày
                        const ordersOnDate = completedOrders.filter(
                          (order) => new Date(order.createdAt).toLocaleDateString("vi-VN") === date,
                        )
                        return (
                          <TableRow key={date}>
                            <TableCell className="font-medium">{date}</TableCell>
                            <TableCell>{ordersOnDate.length} đơn</TableCell>
                            <TableCell className="text-right font-semibold text-primary">
                              {formatPrice(revenue)}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}