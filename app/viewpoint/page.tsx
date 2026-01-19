"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { motion } from "framer-motion"
import { Quote, Shield, Lock, Eye, Heart, Gavel, Scale, CheckCircle2, XCircle } from "lucide-react"

export default function ViewpointPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />

      {/* --- HERO SECTION: Gradient Vàng/Trắng (Đồng bộ) --- */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-yellow-100 via-white to-orange-50 z-0"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/10 rounded-full blur-3xl"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-bold mb-6 border border-red-200 uppercase tracking-wider">
              <Shield size={16} /> Tư tưởng chỉ đạo
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Kiểm Soát Quyền Lực & <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                Sự Trong Sạch Của Đảng
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Phân tích quan điểm của cố Tổng Bí thư Nguyễn Phú Trọng về nguồn gốc tham nhũng và cơ chế 
              "nhốt quyền lực trong lồng" để bảo vệ chế độ.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-24">

          {/* BLOCK 1: KHUYẾT TẬT CỦA QUYỀN LỰC */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-red-200">
                  <span className="font-bold text-xl">1</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Khuyết Tật Bẩm Sinh Của Quyền Lực</h2>
              </div>
              
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                Đảng ta thẳng thắn nhìn nhận: Tham nhũng không phải do chế độ sinh ra, mà là 
                <span className="font-bold text-red-600"> hệ quả tất yếu của quyền lực thiếu kiểm soát</span>.
              </p>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg shadow-sm">
                <Quote className="text-yellow-600 mb-2 w-8 h-8 opacity-50" />
                <p className="italic text-gray-800 font-medium text-lg mb-3">
                  "Bất cứ ai nắm quyền lực mà không bị kiểm soát đều có xu hướng lạm quyền. 
                  Đây là quy luật chung của nhân loại."
                </p>
                <p className="text-sm font-bold text-red-700 uppercase tracking-wide">— Tổng Bí thư Nguyễn Phú Trọng</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gray-900 rounded-2xl rotate-3 opacity-10 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                <Image
                  src="/power-without-oversight-leads-to-abuse-absolute-po.jpg" 
                  alt="Quyền lực thiếu kiểm soát"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </motion.div>
          </div>

          {/* BLOCK 2: CƠ CHẾ "NHỐT QUYỀN LỰC" (THE 4 NO's) */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Chiến Lược "Nhốt Quyền Lực Vào Lồng"</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600">
                Để kiểm soát tham nhũng, Đảng đã và đang xây dựng cơ chế đồng bộ hướng tới 4 mục tiêu (4 Không):
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { 
                  icon: Gavel, 
                  color: "bg-red-600", 
                  title: "KHÔNG DÁM", 
                  desc: "Xử lý nghiêm minh, không vùng cấm, khiến kẻ tham nhũng phải e sợ." 
                },
                { 
                  icon: Lock, 
                  color: "bg-orange-500", 
                  title: "KHÔNG THỂ", 
                  desc: "Cơ chế quản lý chặt chẽ, bịt kín kẽ hở pháp lý." 
                },
                { 
                  icon: Heart, 
                  color: "bg-yellow-500", 
                  title: "KHÔNG MUỐN", 
                  desc: "Giáo dục đạo đức cách mạng, danh dự là điều thiêng liêng nhất." 
                },
                { 
                  icon: Eye, 
                  color: "bg-blue-600", 
                  title: "KHÔNG CẦN", 
                  desc: "Cải cách tiền lương, đảm bảo đời sống để cán bộ yên tâm công tác." 
                },
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 ${item.color} rounded-full flex items-center justify-center text-white mb-4 shadow-lg`}>
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Ảnh minh họa cơ chế */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl mt-8"
            >
               <Image
                  src="/power-control-cage-mechanism-checks-and-balances.jpg"
                  alt="Cơ chế lồng quyền lực"
                  fill
                  className="object-cover"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
                   <p className="text-white text-lg font-medium">Minh họa: Cơ chế kiểm soát quyền lực chặt chẽ</p>
                 </div>
            </motion.div>
          </div>

          {/* BLOCK 3: THA HÓA LÀ KẺ THÙ BÊN TRONG (Table Section) */}
          <div className="space-y-8">
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               className="flex items-center gap-3 justify-center"
            >
               <Scale size={32} className="text-red-600" />
               <h2 className="text-3xl font-bold text-gray-900">Phân Biệt: Bản Chất vs. Hiện Tượng</h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden"
            >
              <div className="p-6 bg-gray-50 border-b border-gray-200">
                <p className="text-center text-gray-600 max-w-2xl mx-auto">
                  Tham nhũng là sự "tha hóa, biến chất" của một bộ phận cán bộ, 
                  <strong> phản bội lại lý tưởng của Đảng</strong>, chứ không phải bản chất của chế độ.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white border-b-2 border-gray-100">
                      <th className="p-5 text-left w-1/2 text-gray-400 font-medium uppercase tracking-wider text-sm">
                        Đảng viên thoái hóa (Tham nhũng)
                      </th>
                      <th className="p-5 text-left w-1/2 text-red-600 font-bold uppercase tracking-wider text-sm bg-red-50/50">
                        Bản chất Đảng chân chính
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-5">
                        <div className="flex items-start gap-3 text-gray-600">
                          <XCircle className="text-gray-400 flex-shrink-0 mt-1" size={20} />
                          <span>Sa vào chủ nghĩa cá nhân, vụ lợi.</span>
                        </div>
                      </td>
                      <td className="p-5 bg-red-50/30">
                        <div className="flex items-start gap-3 text-gray-900 font-medium">
                          <CheckCircle2 className="text-red-600 flex-shrink-0 mt-1" size={20} />
                          <span>Phụng sự Tổ quốc, phục vụ Nhân dân.</span>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-5">
                         <div className="flex items-start gap-3 text-gray-600">
                          <XCircle className="text-gray-400 flex-shrink-0 mt-1" size={20} />
                          <span>Lợi dụng quyền lực để vơ vét.</span>
                        </div>
                      </td>
                      <td className="p-5 bg-red-50/30">
                         <div className="flex items-start gap-3 text-gray-900 font-medium">
                          <CheckCircle2 className="text-red-600 flex-shrink-0 mt-1" size={20} />
                          <span>Hy sinh lợi ích riêng vì lợi ích chung.</span>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="p-5">
                         <div className="flex items-start gap-3 text-gray-600">
                          <XCircle className="text-gray-400 flex-shrink-0 mt-1" size={20} />
                          <span>Là "giặc nội xâm", phá hoại chế độ.</span>
                        </div>
                      </td>
                      <td className="p-5 bg-red-50/30">
                         <div className="flex items-start gap-3 text-gray-900 font-medium">
                          <CheckCircle2 className="text-red-600 flex-shrink-0 mt-1" size={20} />
                          <span>Kiên quyết loại bỏ bộ phận thoái hóa để trong sạch.</span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* BLOCK 4: KẾT LUẬN MẠNH MẼ */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-red-700 to-red-900 rounded-2xl p-10 text-center text-white shadow-2xl shadow-red-900/40"
          >
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wider">Khẳng định</h3>
            <p className="text-xl md:text-2xl font-serif italic leading-relaxed max-w-4xl mx-auto opacity-90">
              "Không có vùng cấm, không có ngoại lệ, bất kể người đó là ai."
            </p>
            <div className="mt-8 pt-8 border-t border-red-500/30 flex flex-col md:flex-row justify-center items-center gap-4 text-red-200 text-sm">
              <span>Đảng Cộng sản Việt Nam</span>
              <span className="hidden md:block">•</span>
              <span>Đại hội XIII</span>
              <span className="hidden md:block">•</span>
              <span>Công tác xây dựng, chỉnh đốn Đảng</span>
            </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  )
}