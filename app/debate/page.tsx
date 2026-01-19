"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { motion } from "framer-motion"
import { Globe, Scale, Gavel, ShieldAlert, CheckCircle2, XCircle, MessageSquareQuote, Zap } from "lucide-react"

export default function DebatePage() {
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
              <MessageSquareQuote size={16} /> Thảo Luận & Phản Biện
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Bác Bỏ Luận Điệu <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                "Một Đảng Đẻ Ra Tham Nhũng"
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Sử dụng tư duy phản biện, bằng chứng thực tế thế giới và lý luận khoa học để làm sáng tỏ 
              bản chất vấn đề: Tham nhũng bắt nguồn từ đâu?
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-24">

          {/* ARGUMENT 1: THỰC TẾ THẾ GIỚI (Global Perspective) */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg text-white">
                <Globe size={32} />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">
                1. Thực Tế Thế Giới: Số Lượng Đảng Không Quyết Định
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-stretch">
               {/* Card 1: Đa đảng */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4 text-gray-500">
                   <div className="p-2 bg-gray-100 rounded-lg"><Zap size={20}/></div>
                   <h3 className="font-bold text-lg">Quốc gia Đa đảng</h3>
                </div>
                <ul className="space-y-4 text-gray-600 leading-relaxed flex-1">
                  <li className="flex gap-3">
                    <XCircle className="text-red-500 flex-shrink-0 mt-1" size={18} />
                    <span>Nhiều quốc gia đa đảng vẫn có tỷ lệ tham nhũng <strong>cực kỳ cao</strong> (đặc biệt ở các nước đang phát triển).</span>
                  </li>
                  <li className="flex gap-3">
                    <XCircle className="text-red-500 flex-shrink-0 mt-1" size={18} />
                    <span>Sự cạnh tranh giữa các đảng đôi khi dẫn đến thỏa hiệp, bao che lợi ích nhóm.</span>
                  </li>
                </ul>
              </motion.div>

               {/* Card 2: Một đảng (Highlight) */}
               <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl shadow-xl border border-red-100 flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 rounded-bl-full -mr-10 -mt-10 opacity-50"></div>
                <div className="flex items-center gap-3 mb-4 text-red-700">
                   <div className="p-2 bg-red-100 rounded-lg"><CheckCircle2 size={20}/></div>
                   <h3 className="font-bold text-lg">Điển hình Một đảng (VD: Singapore)</h3>
                </div>
                <ul className="space-y-4 text-gray-700 leading-relaxed flex-1 relative z-10">
                  <li className="flex gap-3">
                    <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={18} />
                    <span>Singapore (một đảng cầm quyền vượt trội) luôn nằm trong top các quốc gia <strong>trong sạch nhất thế giới</strong>.</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={18} />
                    <span>Hệ thống pháp luật nghiêm minh mới là chìa khóa, không phải số lượng đảng.</span>
                  </li>
                </ul>
              </motion.div>
            </div>

            {/* Image Section */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[350px] rounded-2xl overflow-hidden shadow-2xl mt-6 border border-gray-200"
            >
              <Image
                src="/global-comparison-countries-analysis-debate-argume.jpg"
                alt="Bản đồ so sánh tham nhũng thế giới"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4 text-white text-center">
                <p className="text-sm font-medium">Minh chứng: Tham nhũng là vấn đề toàn cầu, không phụ thuộc vào thể chế chính trị</p>
              </div>
            </motion.div>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

          {/* ARGUMENT 2: RANH GIỚI LÃNH ĐẠO (The Boundary) */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 justify-end text-right"
            >
              <h2 className="text-3xl font-bold text-gray-900">
                2. Phân Biệt: "Đảng Lãnh Đạo" vs "Buông Lỏng"
              </h2>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-lg text-white">
                <Scale size={32} />
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
               {/* Visual Image */}
               <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative group order-2 md:order-1"
              >
                <div className="absolute inset-0 bg-gray-900 rounded-2xl -rotate-3 opacity-10 group-hover:-rotate-6 transition-transform duration-500"></div>
                <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                  <Image
                    src="/anti-corruption-prosecutions-power-control-transpa.jpg"
                    alt="Xử lý tham nhũng quyết liệt"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              {/* Text Content */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6 order-1 md:order-2"
              >
                <p className="text-gray-700 text-lg leading-relaxed">
                  Làm thế nào để biết một Đảng đang lãnh đạo hay dung túng cho tham nhũng? Câu trả lời nằm ở 
                  <span className="font-bold text-red-600"> hành động thực tế</span>.
                </p>

                <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                   <div className="p-4 bg-green-50 border-b border-green-100 flex items-center gap-2">
                      <CheckCircle2 className="text-green-600" />
                      <span className="font-bold text-green-800">Đảng Lãnh Đạo (Thực tế VN)</span>
                   </div>
                   <div className="p-4 space-y-2 text-gray-700">
                      <p>• Dũng cảm nhận diện và công khai sai phạm.</p>
                      <p>• Xử lý "không vùng cấm", kể cả cán bộ cấp cao.</p>
                      <p>• Liên tục hoàn thiện thể chế (Luật PCTN).</p>
                   </div>
                   
                   <div className="p-4 bg-red-50 border-b border-red-100 border-t flex items-center gap-2">
                      <XCircle className="text-red-600" />
                      <span className="font-bold text-red-800">Đảng Buông Lỏng</span>
                   </div>
                   <div className="p-4 space-y-2 text-gray-700">
                      <p>• Bao che, giấu giếm để giữ "uy tín ảo".</p>
                      <p>• Không dám xử lý người có chức quyền.</p>
                      <p>• Để tham nhũng phát triển tràn lan không kiểm soát.</p>
                   </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ARGUMENT 3: FINAL CONCLUSION (Kết luận) */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800 text-white p-10 md:p-16 text-center shadow-2xl"
          >
             {/* Background Decoration */}
             <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-10"></div>
             <div className="absolute -top-20 -left-20 w-64 h-64 bg-red-600 rounded-full blur-[100px] opacity-30"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                <div className="inline-block p-3 bg-white/10 rounded-full mb-2 backdrop-blur-sm">
                   <Gavel size={32} className="text-yellow-400" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Lời Kết: Tham Nhũng Là "Khuyết Tật Của Quyền Lực"
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Nhận định "Một Đảng đẻ ra tham nhũng" là phiến diện. <br/>
                  Bản chất vấn đề nằm ở cơ chế kiểm soát. Một Đảng duy nhất lãnh đạo càng đòi hỏi 
                  <span className="text-yellow-400 font-bold"> trách nhiệm chính trị cao hơn </span> 
                  để tự làm sạch mình, vì sự tồn vong của chế độ phụ thuộc vào niềm tin của nhân dân.
                </p>
                <div className="pt-8">
                   <span className="px-6 py-3 rounded-full border border-yellow-500/50 text-yellow-500 font-semibold bg-yellow-500/10 backdrop-blur-md">
                      Kiên quyết - Kiên trì - Không ngừng nghỉ
                   </span>
                </div>
             </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </div>
  )
}