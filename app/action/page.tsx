"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { motion } from "framer-motion"
import { Users, GraduationCap, Eye, MessageSquare, Briefcase, Search, Shield, Megaphone, Code2, Fingerprint, HeartHandshake } from "lucide-react"

export default function ActionPage() {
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
              <Users size={16} /> Chương 4 & Trách Nhiệm Xã Hội
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Từ Nhận Thức Đến <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                Hành Động Cụ Thể
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Phòng chống tham nhũng không chỉ là nhiệm vụ của Đảng, mà là trách nhiệm của toàn xã hội. 
              Sinh viên cần làm gì để góp phần xây dựng môi trường liêm chính?
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-24">

          {/* BLOCK 1: QUYỀN & NGHĨA VỤ (Role of Citizens) */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-lg text-white">
                <Shield size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                1. Vai Trò Của Xã Hội & Công Dân
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Cột Quyền */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-green-500"
              >
                <h3 className="text-xl font-bold text-green-700 mb-6 flex items-center gap-2">
                  <Megaphone size={24}/> QUYỀN HẠN
                </h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-sm flex-shrink-0">1</span>
                    <span>Phát hiện, tố cáo hành vi tham nhũng của cán bộ, công chức.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-sm flex-shrink-0">2</span>
                    <span>Giám sát hoạt động của cơ quan nhà nước thông qua Mặt trận Tổ quốc và báo chí.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-sm flex-shrink-0">3</span>
                    <span>Được bảo vệ an toàn khi tham gia tố cáo tội phạm.</span>
                  </li>
                </ul>
              </motion.div>

              {/* Cột Nghĩa vụ */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-red-500"
              >
                <h3 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
                  <HeartHandshake size={24}/> NGHĨA VỤ
                </h3>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm flex-shrink-0">1</span>
                    <span>Tuyệt đối không tham gia tiếp tay (hối lộ, chạy chọt) cho tham nhũng.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm flex-shrink-0">2</span>
                    <span>Có ý thức tôn trọng và chấp hành nghiêm chỉnh pháp luật.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm flex-shrink-0">3</span>
                    <span>Hợp tác với cơ quan chức năng trong quá trình điều tra, xử lý.</span>
                  </li>
                </ul>
              </motion.div>
            </div>
            
             {/* Ảnh minh họa */}
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative h-[300px] w-full rounded-2xl overflow-hidden shadow-xl mt-6 border border-gray-200"
              >
                <Image
                  src="/civic-participation-community-action-people-power-.jpg"
                  alt="Sự tham gia của công dân"
                  fill
                  className="object-cover"
                />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <p className="text-white text-xl font-bold border-2 border-white px-6 py-2 rounded uppercase tracking-widest">Sức mạnh toàn dân</p>
                 </div>
              </motion.div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

          {/* BLOCK 2: CƠ CHẾ 4 DÂN (Concept) */}
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Phương Châm Hành Động</h2>
              <div className="inline-block px-6 py-2 bg-yellow-100 text-yellow-800 font-bold rounded-full border border-yellow-200">
                "Dân biết - Dân bàn - Dân làm - Dân kiểm tra"
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { title: "DÂN BIẾT", icon: Eye, color: "text-blue-600", desc: "Công khai minh bạch chính sách, quy hoạch, tài chính." },
                { title: "DÂN BÀN", icon: MessageSquare, color: "text-purple-600", desc: "Thảo luận dân chủ, đóng góp ý kiến xây dựng luật." },
                { title: "DÂN LÀM", icon: Briefcase, color: "text-orange-600", desc: "Trực tiếp thực hiện và tuân thủ các quy định." },
                { title: "DÂN KIỂM TRA", icon: Search, color: "text-red-600", desc: "Giám sát cán bộ, phát hiện sai phạm." },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center group"
                >
                  <div className={`mx-auto w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-gray-100 transition-colors`}>
                    <item.icon className={item.color} size={32}/>
                  </div>
                  <h3 className={`font-bold text-lg mb-2 ${item.color}`}>{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* BLOCK 3: SINH VIÊN (Student Responsibility) */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 justify-end text-right"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900">3. Trách Nhiệm Của Sinh Viên</h2>
                <p className="text-gray-500 text-sm mt-1">Đặc biệt đối với sinh viên Kỹ thuật Phần mềm (Software Engineering)</p>
              </div>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg text-white">
                <GraduationCap size={32} />
              </div>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1: Học tập */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border-l-4 border-yellow-500 shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-yellow-100 rounded text-yellow-700"><Search size={20}/></div>
                  <h4 className="font-bold text-gray-800">Liêm Chính Học Thuật</h4>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Kiên quyết nói không với gian lận thi cử, quay cóp, mua điểm. Rèn luyện tính trung thực từ ghế nhà trường là nền tảng cho sự nghiệp.
                </p>
              </motion.div>

              {/* Card 2: Chuyên môn IT (Highlight) */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-gray-900 p-6 rounded-xl border-l-4 border-blue-500 shadow-xl text-white transform md:-translate-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-600 rounded text-white"><Code2 size={20}/></div>
                  <h4 className="font-bold text-blue-300">Đạo Đức Kỹ Sư (IT Ethics)</h4>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Không viết mã độc, không đánh cắp dữ liệu, không tạo ra các phần mềm gian lận. 
                  <span className="text-yellow-400 block mt-2 font-medium">"Code sạch - Tâm sáng"</span>
                </p>
              </motion.div>

              {/* Card 3: Xã hội */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-md"
              >
                 <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-100 rounded text-red-700"><Fingerprint size={20}/></div>
                  <h4 className="font-bold text-gray-800">Bản Lĩnh Chính Trị</h4>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Có tư duy phản biện, không tin theo các luận điệu xuyên tạc trên mạng xã hội. Dùng công nghệ để lan tỏa điều tích cực.
                </p>
              </motion.div>
            </div>
          </div>

          {/* CALL TO ACTION */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-red-700 to-orange-700 rounded-2xl p-12 text-center text-white shadow-2xl relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 p-12 opacity-10">
                <Users size={120} />
             </div>
             <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest">Lời Kêu Gọi</h3>
                <p className="text-xl md:text-2xl font-serif italic leading-relaxed max-w-3xl mx-auto opacity-95 mb-8">
                  "Mỗi sinh viên hãy là một pháo đài chống tham nhũng, bắt đầu từ những việc nhỏ nhất: 
                  Trung thực với chính mình."
                </p>
                <button className="px-8 py-3 bg-white text-red-700 font-bold rounded-full hover:bg-yellow-50 hover:scale-105 transition-all shadow-lg">
                  Cam Kết Hành Động Ngay
                </button>
             </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  )
}