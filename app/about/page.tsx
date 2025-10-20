import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, Clock, Award, MapPin, Phone } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-6 text-balance">
              Về Blink - An Toàn Cho Người Thân
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl text-pretty">
              Chúng tôi cam kết mang đến những thiết bị định vị GPS thông minh, giúp bạn luôn yên tâm về sự an toàn của
              những người thân yêu nhất.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Sứ mệnh của chúng tôi</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Safe được thành lập với sứ mệnh bảo vệ những người bạn yêu thương. Chúng tôi hiểu rằng không có gì quý
                giá hơn sự an toàn của con em, người già trong gia đình.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Với công nghệ định vị GPS tiên tiến, thiết kế thân thiện và dễ sử dụng, sản phẩm của Safe giúp bạn luôn
                kết nối và biết được vị trí của người thân mọi lúc mọi nơi.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Chúng tôi không chỉ bán sản phẩm, mà còn mang đến sự yên tâm và an tâm cho hàng ngàn gia đình Việt Nam.
              </p>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image src="/happy-family-with-smart-watch.jpg" alt="Gia đình hạnh phúc" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Giá trị cốt lõi</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">An toàn</h3>
                <p className="text-muted-foreground">
                  Sản phẩm được kiểm tra nghiêm ngặt, đảm bảo chất lượng và độ tin cậy cao nhất
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Tận tâm</h3>
                <p className="text-muted-foreground">
                  Đội ngũ hỗ trợ 24/7, luôn sẵn sàng giải đáp mọi thắc mắc của khách hàng
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Clock className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Nhanh chóng</h3>
                <p className="text-muted-foreground">Giao hàng toàn quốc trong 24-48h, đổi trả dễ dàng trong 7 ngày</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Chất lượng</h3>
                <p className="text-muted-foreground">Bảo hành 12 tháng, cam kết sản phẩm chính hãng 100%</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Sản phẩm của chúng tôi</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Safe cung cấp đa dạng thiết bị định vị GPS phù hợp với mọi lứa tuổi và nhu cầu
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image src="/kids-smart-watch-gps.jpg" alt="Sản phẩm cho trẻ em" fill className="object-cover" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cho trẻ em (2-12 tuổi)</h3>
                <p className="text-muted-foreground mb-4">
                  Đồng hồ thông minh và thiết bị định vị với thiết kế vui nhộn, dễ sử dụng. Tích hợp GPS chính xác, gọi
                  2 chiều và nút SOS khẩn cấp.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/?category=kids">Xem sản phẩm</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src="/teen-fitness-tracker-gps.jpg"
                    alt="Sản phẩm cho thanh thiếu niên"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cho thanh thiếu niên (13-19 tuổi)</h3>
                <p className="text-muted-foreground mb-4">
                  Vòng đeo tay thông minh với thiết kế thời trang, theo dõi sức khỏe và định vị GPS. Phù hợp với lối
                  sống năng động của teen.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/?category=teen">Xem sản phẩm</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src="/elderly-smart-watch-sos.jpg"
                    alt="Sản phẩm cho người cao tuổi"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cho người cao tuổi (60+)</h3>
                <p className="text-muted-foreground mb-4">
                  Đồng hồ và mặt dây chuyền định vị với màn hình lớn, nút SOS dễ nhấn. Theo dõi sức khỏe và nhắc uống
                  thuốc.
                </p>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/?category=elderly">Xem sản phẩm</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Liên hệ với chúng tôi</h2>
            <p className="text-muted-foreground mb-8">
              Có câu hỏi hoặc cần tư vấn? Đội ngũ Safe luôn sẵn sàng hỗ trợ bạn
            </p>
            <div className="grid gap-6 md:grid-cols-2 text-left">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Địa chỉ</h3>
                      <p className="text-muted-foreground">123 Đường ABC, Quận 1, TP. Hồ Chí Minh</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Liên hệ</h3>
                      <p className="text-muted-foreground">Hotline: 1900 xxxx</p>
                      <p className="text-muted-foreground">Email: support@safe.vn</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/">Khám phá sản phẩm</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
