"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { motion } from "framer-motion"
import { BookOpen, Scale, AlertTriangle, CheckCircle, XCircle, ShieldCheck, Gavel, FileText } from "lucide-react"

export default function TheoryPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-yellow-100 via-white to-orange-50 z-0"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-bold mb-6 border border-red-200 uppercase tracking-wider">
              <BookOpen size={16} /> Chương 4 & Tài Liệu PCTN
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Cơ Sở Lý Luận Về <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                Quyền Lực & Kiểm Soát Tham Nhũng
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Phân tích bản chất Nhà nước pháp quyền XHCN và nguồn gốc của tham nhũng dựa trên nền tảng 
              Giáo trình Chủ nghĩa Xã hội Khoa học (2019) và các văn bản chỉ đạo của Đảng.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-20">
          
          {/* MỤC 1: DÂN CHỦ & NHÀ NƯỚC */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-lg text-white">
                <ShieldCheck size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                1. Bản Chất Nhà Nước & Mục Tiêu Chống Tham Nhũng
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-6 text-gray-700 text-lg leading-relaxed text-justify"
              >
                <p>
                  Theo <strong>Giáo trình CNXHKH (Chương 4)</strong>, bản chất của Nhà nước pháp quyền XHCN Việt Nam là 
                  <span className="font-bold text-red-600 bg-red-50 px-1 rounded"> "của dân, do dân, vì dân"</span>.
                </p>
                <p>
                  Tham nhũng là hành vi xâm phạm trực tiếp đến quyền làm chủ của nhân dân. Do đó:
                </p>
                
                {/* Highlight Box */}
                <div className="bg-white p-6 rounded-xl border-l-4 border-red-600 shadow-lg shadow-gray-200/50">
                  <h4 className="font-bold text-gray-900 flex items-center gap-2 mb-2">
                    <Gavel size={20} className="text-red-600"/> Luận điểm cốt lõi:
                  </h4>
                  <ul className="space-y-3 text-sm md:text-base">
                    <li className="flex gap-3">
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                      <span>Đấu tranh PCTN là để <strong>bảo vệ chế độ</strong>, không phải là đấu đá nội bộ.</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                      <span>Nếu không chống tham nhũng, quyền lực nhà nước sẽ bị <strong>"tư hữu hóa"</strong>.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Image with Shadow Effect */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-red-600 rounded-2xl rotate-3 opacity-10 group-hover:rotate-6 transition-transform duration-500"></div>
                <div className="relative h-[350px] rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-gray-100">
                  <Image
                    src="/democratic-socialism-government-of-people-by-peopl.jpg"
                    alt="Nhà nước của dân, do dân, vì dân"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  {/* Image Caption Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-medium">Minh họa: Quyền lực thuộc về nhân dân</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

          {/* MỤC 2: BẢN CHẤT THAM NHŨNG */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg text-white">
                <AlertTriangle size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                2. Nguồn Gốc & Bản Chất Của Tham Nhũng
              </h2>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100"
            >
              <div className="grid md:grid-cols-5">
                {/* Cột trái: Nội dung lý thuyết */}
                <div className="md:col-span-3 p-8 space-y-6">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <FileText className="text-yellow-600"/> Theo Tài liệu giảng dạy PCTN:
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-justify">
                    Tham nhũng là hành vi của người có chức vụ, quyền hạn đã <strong>lợi dụng chức vụ, quyền hạn</strong> đó vì vụ lợi.
                    Đây là hiện tượng xã hội tiêu cực, mang tính lịch sử, xuất hiện trong mọi nhà nước.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                      <p className="font-bold text-red-800 mb-1">Nguyên nhân Khách quan</p>
                      <p className="text-sm text-red-600/80">Cơ chế quản lý lỏng lẻo, pháp luật chưa đồng bộ, thu nhập cán bộ thấp.</p>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                      <p className="font-bold text-yellow-800 mb-1">Nguyên nhân Chủ quan</p>
                      <p className="text-sm text-yellow-700/80">Sự suy thoái về tư tưởng chính trị, đạo đức, lối sống (Đây là nguyên nhân gốc rễ).</p>
                    </div>
                  </div>
                </div>

                {/* Cột phải: Hình ảnh minh họa */}
                <div className="md:col-span-2 relative h-full min-h-[300px]">
                   <Image
                    src="/corruption-analysis-causes-ethical-degradation-pow.jpg"
                    alt="Phân tích nguyên nhân tham nhũng"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* MỤC 3: BẢNG SO SÁNH */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8 flex justify-center items-center gap-3">
              <Scale size={32} className="text-blue-600" />
              So Sánh: Lý Luận Sai Lệch vs. Lý Luận Khoa Học
            </h2>

            <div className="overflow-hidden rounded-xl shadow-2xl border border-gray-200 bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                    <th className="p-5 text-left font-bold w-1/4">Tiêu Chí</th>
                    <th className="p-5 text-left font-bold w-1/3 border-l border-gray-700">
                      <div className="flex items-center gap-2 text-red-400">
                        <XCircle size={20}/> Quan Điểm Sai Trái
                      </div>
                    </th>
                    <th className="p-5 text-left font-bold w-1/3 border-l border-gray-700">
                       <div className="flex items-center gap-2 text-green-400">
                        <CheckCircle size={20}/> Quan Điểm Đúng Đắn
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-5 font-bold text-gray-800">1. Nguồn gốc tham nhũng</td>
                    <td className="p-5 text-gray-600 border-l border-gray-100">
                      Cho rằng do chế độ "một Đảng" sinh ra, thiếu sự kiểm soát chéo.
                    </td>
                    <td className="p-5 text-gray-900 font-medium border-l border-gray-100 bg-blue-50/30">
                      Do quyền lực không được kiểm soát chặt chẽ, bất kể chế độ nào (đa đảng hay một đảng).
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-5 font-bold text-gray-800">2. Bản chất hiện tượng</td>
                    <td className="p-5 text-gray-600 border-l border-gray-100">
                      Là bản chất, là "sản phẩm" của chế độ XHCN.
                    </td>
                    <td className="p-5 text-gray-900 font-medium border-l border-gray-100 bg-blue-50/30">
                      Là "khuyết tật bẩm sinh" của quyền lực và sự tha hóa biến chất của cá nhân cán bộ.
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-5 font-bold text-gray-800">3. Giải pháp</td>
                    <td className="p-5 text-gray-600 border-l border-gray-100">
                      Đòi xóa bỏ vai trò lãnh đạo của Đảng.
                    </td>
                    <td className="p-5 text-gray-900 font-medium border-l border-gray-100 bg-blue-50/30">
                      "Nhốt quyền lực vào lồng cơ chế", hoàn thiện pháp luật và xây dựng chỉnh đốn Đảng.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-center text-sm text-gray-500 italic mt-4">
              * Bảng so sánh được tổng hợp dựa trên quan điểm của TBT Nguyễn Phú Trọng và thực tiễn thế giới.
            </p>
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  )
}