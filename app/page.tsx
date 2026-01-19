// app/page.tsx
"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import HTMLFlipBook from 'react-pageflip' // Cần: npm install react-pageflip
import { ArrowUp, ArrowRight, BookOpen, ShieldAlert, Scale } from "lucide-react"

// --- Helper Components ---

// 1. Back To Top Component
const BackToTop = () => {
  const [visible, setVisible] = useState(false)
  
  useEffect(() => {
    const toggleVisibility = () => window.scrollY > 300 ? setVisible(true) : setVisible(false)
    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  if (!visible) return null
  return (
    <button 
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 p-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300"
    >
      <ArrowUp size={24} />
    </button>
  )
}

// --- Main Page ---

export default function HomePage() {
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    "/banner-slide-1.jpg", // Thay bằng ảnh thật của bạn
    "/banner-slide-2.jpg",
    "/banner-slide-3.jpg"
  ]

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      
      {/* ---------------- BANNER 1: INTRO (Gradient Vàng - Trắng) ---------------- */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-yellow-100 via-white to-orange-50 z-0"></div>
        
        {/* Decorative Circles */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold mb-4 border border-red-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Chủ đề thảo luận nóng
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Liệu có phải <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                "Một Đảng đẻ ra tham nhũng"?
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Phân tích sâu sắc về mối quan hệ giữa quyền lực và sự tha hóa dưới góc nhìn của 
              Chủ nghĩa Xã hội Khoa học và thực tiễn tại Việt Nam.
            </p>

            <div className="flex justify-center gap-4 pt-4">
              <button className="px-8 py-3 bg-red-600 text-white rounded-lg font-semibold shadow-lg hover:bg-red-700 hover:shadow-red-500/30 transition-all flex items-center gap-2">
                Tìm hiểu ngay <ArrowRight size={18} />
              </button>
              <button className="px-8 py-3 bg-white text-gray-800 border border-gray-200 rounded-lg font-semibold hover:bg-gray-50 transition-all">
                Xem video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- BANNER 2: CAROUSEL (3 Ảnh Auto Chuyển) ---------------- */}
      <section className="py-0 relative">
        <div className="w-full h-[500px] md:h-[600px] relative overflow-hidden group">
          {slides.map((src, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Fallback color nếu chưa có ảnh */}
              <div className="relative w-full h-full bg-gray-200">
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  fill
                  className="object-cover brightness-75"
                />
                {/* Overlay Text trên slide */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="text-center text-white p-6 max-w-3xl">
                    <h3 className="text-3xl md:text-4xl font-bold mb-2 shadow-sm">
                      {index === 0 ? "Quyết Tâm Chính Trị Cao" : index === 1 ? "Không Có Vùng Cấm" : "Nhốt Quyền Lực Vào Lồng"}
                    </h3>
                    <p className="text-lg opacity-90">
                      {index === 0 ? "Đấu tranh phòng, chống tham nhũng là nhiệm vụ sống còn." : index === 1 ? "Xử lý nghiêm minh mọi hành vi vi phạm pháp luật." : "Xây dựng cơ chế phòng ngừa chặt chẽ."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentSlide ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BANNER 3: BỐ CỤC ZIG-ZAG (Tranh Hiện Thực) ---------------- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          
          {/* Block 1: Ảnh Trái - Text Phải */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
               <div className="absolute inset-0 bg-gray-200 animate-pulse"></div> {/* Placeholder */}
               <Image src="/reality-1.jpg" alt="Thực trạng" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
                <ShieldAlert size={28} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Bản Chất Của Quyền Lực</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                "Quyền lực luôn có xu hướng tha hóa nếu không được kiểm soát". Đây là quy luật chung của nhân loại, 
                không phân biệt thể chế chính trị. Tham nhũng không sinh ra từ "một Đảng", mà sinh ra từ 
                sự buông lỏng quản lý.
              </p>
              <ul className="space-y-3">
                {['Quyền lực thiếu kiểm soát', 'Sự suy thoái đạo đức', 'Cơ chế xin - cho'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="w-2 h-2 bg-red-500 rounded-full"/> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Block 2: Text Trái - Ảnh Phải */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 space-y-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600">
                <Scale size={28} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Chiếc Lồng Cơ Chế</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Tổng Bí thư Nguyễn Phú Trọng đã nhấn mạnh việc "nhốt quyền lực vào lồng cơ chế". 
                Đó là hệ thống luật pháp nghiêm minh, công khai, minh bạch để cán bộ "không thể, không dám" tham nhũng.
              </p>
              <blockquote className="border-l-4 border-yellow-400 pl-4 italic text-gray-600 bg-yellow-50/50 py-2 pr-2">
                "Phải cắt bỏ những cành sâu mọt để cứu cả cái cây."
              </blockquote>
            </div>
            <div className="order-1 md:order-2 relative h-[400px] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
               <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
               <Image src="/reality-2.jpg" alt="Lò lửa chống tham nhũng" fill className="object-cover" />
            </div>
          </div>

           {/* Block 3: Ảnh Trái - Text Phải */}
           <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
               <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
               <Image src="/reality-3.jpg" alt="Niềm tin nhân dân" fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                <BookOpen size={28} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Củng Cố Niềm Tin</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Kết quả thực tiễn cho thấy, việc Đảng mạnh tay xử lý sai phạm không làm yếu đi chế độ, 
                mà ngược lại, càng làm tăng thêm niềm tin của nhân dân vào công lý và sự lãnh đạo của Đảng.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------- BANNER 4: NEWS SECTION (Thông tin chủ đề) ---------------- */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Thông Tin & Sự Kiện</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-600">Cập nhật những bài viết mới nhất về công tác xây dựng Đảng</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                <div className="h-48 bg-gray-200 relative">
                  <Image src="{`/news-${item}.jpg`}" alt="News" fill className="object-cover" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-bold text-red-600 mb-2 uppercase tracking-wide">Tin Nổi Bật</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {item === 1 ? "Tổng kết 10 năm công tác phòng chống tham nhũng" : item === 2 ? "Những điểm mới trong quy định 144 về chuẩn mực đạo đức" : "Bài học từ những vụ án kinh tế lớn"}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
                    Những phân tích chuyên sâu về các vụ án gần đây và bài học rút ra cho công tác quản lý cán bộ...
                  </p>
                  <a href="#" className="text-gray-900 font-semibold text-sm hover:text-red-600 transition-colors flex items-center gap-1 mt-auto">
                    Đọc tiếp <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BANNER 5: LIPBOOK (Thư viện ảnh thực tiễn) ---------------- */}
      {/* LƯU Ý: Đây là component sử dụng thư viện `react-pageflip`.
         Nếu chưa cài đặt, phần này sẽ lỗi. Đảm bảo chạy `npm install react-pageflip` 
      */}
      <section className="py-24 bg-[#2c2c2c] text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10"></div> {/* Texture noise */}
        
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-yellow-500 mb-2">Hồ Sơ Tư Liệu</h2>
          <p className="text-gray-400 mb-12">Lật giở những trang tư liệu thực tế (Di chuột hoặc click để lật trang)</p>

          <div className="flex justify-center items-center">
            {/* BOOK CONTAINER */}
            <div className="relative shadow-2xl rounded-sm">
               {/* @ts-ignore - Bỏ qua lỗi Typescript nếu thư viện chưa có @types đầy đủ
                 width/height là kích thước 1 trang 
               */}
               <HTMLFlipBook 
                  width={400} 
                  height={550} 
                  showCover={true}
                  className="mx-auto shadow-2xl"
                  style={{}} // Props bắt buộc của thư viện
                  startPage={0}
                  size="fixed"
                  minWidth={300}
                  maxWidth={1000}
                  minHeight={400}
                  maxHeight={1533}
                  drawShadow={true}
                  flippingTime={1000}
                  usePortrait={true}
                  startZIndex={0}
                  autoSize={true}
                  maxShadowOpacity={0.5}
                  mobileScrollSupport={true}
                  clickEventForward={true}
                  useMouseEvents={true}
                  swipeDistance={30}
                  showPageCorners={true}
                  disableFlipByClick={false}
               >
                  {/* COVER */}
                  <div className="bg-[#8b0000] text-yellow-400 p-8 border-4 border-yellow-600 flex flex-col justify-center items-center h-full shadow-inner">
                    <div className="border-2 border-yellow-400 p-6 w-full h-full flex flex-col justify-center items-center">
                      <h3 className="text-4xl font-serif font-bold text-center mb-4">HỒ SƠ<br/>CHỐNG THAM NHŨNG</h3>
                      <div className="w-16 h-16 rounded-full border-2 border-yellow-400 flex items-center justify-center mb-6">★</div>
                      <p className="text-sm uppercase tracking-widest">Tư liệu & Hình ảnh</p>
                    </div>
                  </div>

                  {/* PAGE 1 */}
                  <div className="bg-[#f4e4bc] text-gray-800 p-6 h-full border-r border-gray-300 shadow-inner">
                    <div className="h-1/2 relative mb-4 border-4 border-white shadow-md">
                       <Image src="/evidence-1.jpg" alt="Tư liệu 1" fill className="object-cover" />
                    </div>
                    <h4 className="font-serif font-bold text-xl text-[#8b0000] mb-2">Vụ án chuyến bay giải cứu</h4>
                    <p className="text-sm text-justify font-serif leading-relaxed">
                      Hình ảnh xét xử cho thấy sự nghiêm minh của pháp luật. Không có vùng cấm đối với bất kỳ ai, kể cả quan chức cấp cao.
                    </p>
                    <div className="mt-4 text-xs text-gray-500 italic text-right">- Trang 1 -</div>
                  </div>

                  {/* PAGE 2 */}
                  <div className="bg-[#f4e4bc] text-gray-800 p-6 h-full border-l border-gray-300 shadow-inner">
                    <h4 className="font-serif font-bold text-xl text-[#8b0000] mb-2">Thu hồi tài sản</h4>
                    <p className="text-sm text-justify font-serif leading-relaxed mb-4">
                      Công tác thu hồi tài sản tham nhũng đạt được những con số kỷ lục, trả lại nguồn lực cho nhà nước và nhân dân.
                    </p>
                    <div className="h-1/2 relative border-4 border-white shadow-md">
                       <Image src="/evidence-2.jpg" alt="Tư liệu 2" fill className="object-cover" />
                    </div>
                     <div className="mt-auto text-xs text-gray-500 italic text-center">- Trang 2 -</div>
                  </div>

                  {/* PAGE 3 */}
                   <div className="bg-[#f4e4bc] text-gray-800 p-6 h-full border-r border-gray-300 shadow-inner flex flex-col justify-center items-center">
                     <h4 className="font-serif font-bold text-2xl text-[#8b0000] mb-6">Kết Luận</h4>
                     <p className="font-serif text-center italic text-lg px-4">
                       "Lò đã nóng lên rồi thì củi tươi vào cũng phải cháy."
                     </p>
                     <div className="w-24 h-1 bg-[#8b0000] my-6"></div>
                     <div className="mt-auto text-xs text-gray-500 italic">- Trang 3 -</div>
                  </div>
                  
                  {/* BACK COVER */}
                   <div className="bg-[#5c0000] text-yellow-500 p-8 flex justify-center items-center h-full">
                     <p className="font-bold tracking-widest uppercase">Kết thúc hồ sơ</p>
                   </div>
               </HTMLFlipBook>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </div>
  )
}