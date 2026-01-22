// components/footer.tsx
export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300 border-t-4 border-red-700">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Cột 1: Giới thiệu */}
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-xl font-bold text-white uppercase border-b border-gray-700 pb-2">
              Về Dự Án
            </h3>
            <p className="text-sm leading-7 text-gray-400 text-justify">
              Website là sản phẩm sáng tạo thuộc môn học <strong>Chủ nghĩa Xã hội Khoa học</strong>. 
              Mục tiêu nhằm làm rõ các luận điểm sai trái về tham nhũng và khẳng định vai trò lãnh đạo của Đảng.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white uppercase border-b border-gray-700 pb-2">
              Điều hướng
            </h3>
            <ul className="space-y-2 text-sm">
              {['Trang chủ', 'Cơ sở lý luận', 'Quan điểm Đảng', 'Phản biện'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-yellow-500 hover:pl-2 transition-all duration-300 flex items-center gap-2">
                    <span className="text-red-600">›</span> {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Nguồn tài liệu */}
          <div className="space-y-4">
             <h3 className="text-xl font-bold text-white uppercase border-b border-gray-700 pb-2">
              Tài liệu tham khảo
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex gap-3">
                <span className="text-yellow-500 text-lg">♦</span>
                <span>Giáo trình CNXHKH (2019)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 text-lg">♦</span>
                <span>Sách của TBT Nguyễn Phú Trọng về PCTN</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-500 text-lg">♦</span>
                <span>Văn kiện Đại hội XIII</span>
              </li>
            </ul>
          </div>

          {/* Cột 4: Trích dẫn */}
          <div className="space-y-4 bg-gray-800/50 p-6 rounded-lg border border-gray-700">
             <h3 className="text-lg font-bold text-yellow-500 mb-2">
              Lời Bác Dặn
            </h3>
            <p className="italic text-sm text-gray-300 leading-relaxed">
              "Quan liêu, tham ô, lãng phí là tội ác. Phải tẩy sạch nó để thực hiện cần, kiệm, liêm, chính."
            </p>
            <p className="text-right text-xs font-bold text-white mt-2">— Hồ Chí Minh</p>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          {/* Credits */}
          <div className="mb-8 flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="flex items-center gap-3 bg-gray-800/50 px-6 py-3 rounded-lg border border-gray-700 hover:border-yellow-600 transition-all">
              <img src="/notebooklm-scaled.webp" alt="NotebookLM" className="h-6 w-6 object-contain" />
              <div className="text-left">
                <p className="text-xs text-gray-500">Nội dung được hỗ trợ bởi</p>
                <p className="text-sm font-semibold text-white">NotebookLM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-gray-800/50 px-6 py-3 rounded-lg border border-gray-700 hover:border-yellow-600 transition-all">
              <img src="/gemini-logo.png" alt="Gemini AI" className="h-6 w-6 object-contain" />
              <div className="text-left">
                <p className="text-xs text-gray-500">Tất cả hình ảnh được tạo bởi</p>
                <p className="text-sm font-semibold text-white">Nano Banana Pro - Gemini AI</p>
              </div>
            </div>
          </div>
          
          <div className="text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2025 Scientific Socialism Project. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Bảo mật</a>
              <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}