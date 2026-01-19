import { GoogleGenerativeAI } from '@google/generative-ai'; // <--- Dùng thư viện này
import { NextResponse } from 'next/server';

// Cache để tiết kiệm request
const cache = new Map<string, { explanation: string; timestamp: number }>();
const CACHE_DURATION = 60 * 60 * 1000; // 1 giờ

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    // 1. Kiểm tra Cache
    const cached = cache.get(text);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return NextResponse.json({ explanation: cached.explanation });
    }

    // 2. Kiểm tra input
    if (!text || text.length > 500) {
      return NextResponse.json(
        { error: 'Text quá dài (tối đa 500 ký tự)' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    // DEBUG: In ra log server để xem key có nhận không (Chỉ hiện trong Terminal, không hiện trên trình duyệt)
    console.log("Server API Key Check:", apiKey ? "Đã nhận key: " + apiKey : "Chưa nhận key (undefined)");

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Server chưa cấu hình API Key' },
        { status: 500 }
      );
    }

    // --- CẤU HÌNH QUAN TRỌNG ---
    // Model: gemini-1.5-flash (Nhanh & Free)
    // Version: v1beta (Bắt buộc cho dòng 2.5)
    const MODEL_NAME = 'gemini-2.5-flash';
    const API_VERSION = 'v1beta';
    
    const url = `https://generativelanguage.googleapis.com/${API_VERSION}/models/${MODEL_NAME}:generateContent?key=${apiKey}`;

    console.log("Calling URL:", url); // Debug URL xem đúng chưa

    const prompt = `Giải thích ngắn gọn (dưới 50 từ) thuật ngữ: "${text}" theo quan điểm chính trị xã hội.`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Google API Error:", JSON.stringify(data, null, 2));
      // Nếu Flash lỗi, fallback về model cũ gemini-pro
      if (data.error?.code === 404) {
         return NextResponse.json({ error: 'Model không tìm thấy. Hãy thử đổi sang gemini-pro.' }, { status: 404 });
      }
      return NextResponse.json({ error: data.error?.message || 'Lỗi API' }, { status: response.status });
    }

    const explanation = data.candidates?.[0]?.content?.parts?.[0]?.text || "Không có phản hồi.";

    return NextResponse.json({ explanation });

  } catch (error: any) {
    console.error('Server Error:', error);
    return NextResponse.json({ error: 'Lỗi server nội bộ' }, { status: 500 });
  }
}