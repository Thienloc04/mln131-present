"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Clock, Trophy, ChevronRight, RotateCcw } from "lucide-react"
import * as XLSX from "xlsx"

interface Question {
  stt: number
  cauHoi: string
  dapAnA: string
  dapAnB: string
  dapAnC: string
  dapAnD: string
  dung: string
  giaiThich: string
}

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [timeLeft, setTimeLeft] = useState(10)
  const [isAnswered, setIsAnswered] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load Excel file
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch("/data/Book1.xlsx")
        if (!response.ok) {
          throw new Error("Không thể tải file câu hỏi. Vui lòng đảm bảo file Book1.xlsx đã được đặt trong thư mục public/data/")
        }
        
        const arrayBuffer = await response.arrayBuffer()
        const workbook = XLSX.read(arrayBuffer, { type: "array" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const data = XLSX.utils.sheet_to_json(worksheet) as any[]

        // Parse data
        const parsedQuestions: Question[] = data.map((row: any) => ({
          stt: row.STT || row.stt,
          cauHoi: row["Câu hỏi"] || row.cauHoi || "",
          dapAnA: row["Đáp án A"] || row.dapAnA || "",
          dapAnB: row["Đáp án B"] || row.dapAnB || "",
          dapAnC: row["Đáp án C"] || row.dapAnC || "",
          dapAnD: row["Đáp án D"] || row.dapAnD || "",
          dung: row["Đúng"] || row.dung || "",
          giaiThich: row["Giải thích lí do"] || row.giaiThich || ""
        }))

        // Random 10 questions
        const shuffled = [...parsedQuestions].sort(() => Math.random() - 0.5)
        const selected = shuffled.slice(0, Math.min(10, shuffled.length))
        
        setQuestions(selected)
        setLoading(false)
      } catch (err) {
        console.error("Error loading questions:", err)
        setError(err instanceof Error ? err.message : "Lỗi không xác định")
        setLoading(false)
      }
    }

    loadQuestions()
  }, [])

  // Timer countdown
  useEffect(() => {
    if (!gameStarted || isAnswered || showResult) return

    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      // Time's up - auto submit wrong answer
      handleAnswer("")
    }
  }, [timeLeft, gameStarted, isAnswered, showResult])

  const handleAnswer = (answer: string) => {
    if (isAnswered) return

    setSelectedAnswer(answer)
    setIsAnswered(true)

    const currentQuestion = questions[currentQuestionIndex]
    if (answer === currentQuestion.dung) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setTimeLeft(10)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    // Re-shuffle questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    setQuestions(shuffled)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setTimeLeft(10)
    setIsAnswered(false)
    setGameStarted(false)
  }

  const startGame = () => {
    setGameStarted(true)
    setTimeLeft(10)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Đang tải câu hỏi...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100">
        <Navbar />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[80vh]">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle className="text-red-600">Lỗi tải dữ liệu</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{error}</p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <p className="text-sm text-yellow-700">
                  <strong>Hướng dẫn:</strong> Vui lòng copy file <code className="bg-yellow-100 px-1 rounded">Book1.xlsx</code> vào thư mục <code className="bg-yellow-100 px-1 rounded">public/data/</code>
                </p>
              </div>
              <Button onClick={() => window.location.reload()} variant="outline">
                <RotateCcw className="mr-2 h-4 w-4" />
                Thử lại
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <Navbar />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[80vh]">
          <Card className="max-w-2xl w-full shadow-2xl">
            <CardHeader className="text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
              <CardTitle className="text-4xl font-bold mb-2">Quiz Giám Sát Quyền Lực</CardTitle>
              <p className="text-purple-100">Kiểm tra kiến thức của bạn!</p>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                  <h3 className="font-bold text-xl mb-4 text-blue-900"> Luật chơi:</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Tổng cộng <strong>10 câu hỏi</strong> được chọn ngẫu nhiên</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Mỗi câu hỏi có thời gian <strong>10 giây</strong></span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Chọn 1 trong 4 đáp án (A, B, C, D)</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>Xem giải thích chi tiết sau mỗi câu</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">X</span>
                      <span>Hết giờ = tự động tính sai</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 mb-2">Sẵn sàng chưa?</p>
                  <Button 
                    onClick={startGame} 
                    size="lg" 
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-12 py-6 text-xl rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    Bắt đầu chơi
                    <ChevronRight className="ml-2 h-6 w-6" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100
    let resultColor = "text-red-600"
    let resultMessage = "Cần cố gắng thêm! 💪"
    
    if (percentage >= 80) {
      resultColor = "text-green-600"
      resultMessage = "Xuất sắc! 🎉"
    } else if (percentage >= 60) {
      resultColor = "text-blue-600"
      resultMessage = "Khá tốt! 👍"
    } else if (percentage >= 40) {
      resultColor = "text-yellow-600"
      resultMessage = "Ổn đấy! 😊"
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <Card className="max-w-2xl mx-auto shadow-2xl">
            <CardHeader className="text-center bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
              <Trophy className="w-16 h-16 mx-auto mb-4" />
              <CardTitle className="text-3xl font-bold">Kết quả</CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <div className="mb-8">
                <div className={`text-6xl font-bold mb-2 ${resultColor}`}>
                  {score}/{questions.length}
                </div>
                <p className="text-2xl text-gray-600 mb-4">{resultMessage}</p>
                <div className="text-xl text-gray-500">
                  Điểm số: <span className="font-bold">{percentage.toFixed(0)}%</span>
                </div>
              </div>

              <Progress value={percentage} className="h-4 mb-8" />

              <div className="space-y-4">
                <Button 
                  onClick={handleRestart} 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Chơi lại
                </Button>
                <Button 
                  onClick={() => window.location.href = "/"} 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                >
                  Về trang chủ
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header với thông tin game */}
        <div className="max-w-4xl mx-auto mb-6">
          <div className="flex justify-between items-center bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-sm text-gray-500">Câu hỏi</p>
                <p className="text-2xl font-bold text-blue-600">{currentQuestionIndex + 1}/{questions.length}</p>
              </div>
              <div className="h-10 w-px bg-gray-300"></div>
              <div className="text-center">
                <p className="text-sm text-gray-500">Điểm</p>
                <p className="text-2xl font-bold text-green-600">{score}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className={`h-6 w-6 ${timeLeft <= 3 ? 'text-red-600 animate-pulse' : 'text-blue-600'}`} />
              <span className={`text-3xl font-bold ${timeLeft <= 3 ? 'text-red-600' : 'text-gray-700'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>
          
          <Progress value={progress} className="h-2 mt-4" />
        </div>

        {/* Câu hỏi */}
        <Card className="max-w-4xl mx-auto shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl">
              {currentQuestion.cauHoi}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid gap-4 mb-6">
              {["A", "B", "C", "D"].map((option) => {
                const answerText = currentQuestion[`dapAn${option}` as keyof Question] as string
                const isCorrect = option === currentQuestion.dung
                const isSelected = option === selectedAnswer
                
                let buttonClass = "w-full text-left p-6 rounded-lg border-2 transition-all duration-300 hover:scale-105 "
                
                if (isAnswered) {
                  if (isCorrect) {
                    buttonClass += "bg-green-100 border-green-500 text-green-900 font-bold"
                  } else if (isSelected) {
                    buttonClass += "bg-red-100 border-red-500 text-red-900"
                  } else {
                    buttonClass += "bg-gray-100 border-gray-300 text-gray-500"
                  }
                } else {
                  buttonClass += "bg-white border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                }

                return (
                  <button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    disabled={isAnswered}
                    className={buttonClass}
                  >
                    <div className="flex items-start">
                      <span className="font-bold text-xl mr-4 min-w-[2rem]">{option}.</span>
                      <span className="text-lg">{answerText}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Giải thích */}
            {isAnswered && (
              <div className="mt-6 p-6 bg-blue-50 rounded-lg border-2 border-blue-200 animate-in fade-in slide-in-from-bottom-4">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center">
                  <span className="mr-2">💡</span>
                  Giải thích:
                </h4>
                <p className="text-gray-700 leading-relaxed">{currentQuestion.giaiThich}</p>
                
                <Button 
                  onClick={handleNext} 
                  className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  size="lg"
                >
                  {currentQuestionIndex < questions.length - 1 ? "Câu tiếp theo" : "Xem kết quả"}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  )
}
