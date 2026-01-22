// components/navbar.tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Menu, Search, X } from "lucide-react"
import { useState, useEffect } from "react"

export function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Hiệu ứng đổi màu khi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    { href: "/", label: "TRANG CHỦ" },
    { href: "/theory", label: "CƠ SỞ LÝ LUẬN" },
    { href: "/viewpoint", label: "QUAN ĐIỂM ĐẢNG" },
    { href: "/debate", label: "PHẢN BIỆN" },
    { href: "/action", label: "HÀNH ĐỘNG" },
    { href: "/quiz", label: "QUIZ" },
  ]

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-gray-200 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-red-600 rounded-sm flex items-center justify-center shadow-md group-hover:bg-red-700 transition-colors">
              <span className="text-yellow-400 font-bold text-xl">☭</span>
            </div>
            <div className="flex flex-col">
              <span className={cn("font-bold text-lg leading-tight uppercase", isScrolled ? "text-gray-900" : "text-gray-900")}>
                Chủ Nghĩa Xã Hội
              </span>
              <span className="text-xs text-red-600 font-semibold tracking-widest">KHOA HỌC & THỰC TIỄN</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 relative group overflow-hidden",
                  pathname === link.href
                    ? "bg-red-50 text-red-600 ring-1 ring-red-200"
                    : "text-gray-600 hover:text-red-600 hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex p-2 text-gray-500 hover:text-red-600 transition-colors">
               <Search size={20} />
            </button>
            <button 
              className="md:hidden p-2 text-gray-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-4 shadow-lg animate-in slide-in-from-top-5">
           <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-3 rounded-md hover:bg-red-50 text-gray-700 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
           </div>
        </div>
      )}
    </nav>
  )
}