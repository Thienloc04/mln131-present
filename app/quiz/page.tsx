"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Clock, Trophy, ChevronRight, RotateCcw } from "lucide-react"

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

  // Load questions from JSON file
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch("/data/questions.json")
        if (!response.ok) {
          throw new Error("Không thể tải file câu hỏi. Vui lòng kiểm tra lại file questions.json trong thư mục public/data/")
        }
        
        const data: Question[] = await response.json()

        // Shuffle all questions
        const shuffled = [...data].sort(() => Math.random() - 0.5)
        
        setQuestions(shuffled)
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
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center pt-20">
        <div className="text-center animate-in fade-in duration-500">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-semibold animate-pulse">Đang tải câu hỏi...</p>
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
                  <strong>Hướng dẫn:</strong> Vui lòng kiểm tra file <code className="bg-yellow-100 px-1 rounded">questions.json</code> trong thư mục <code className="bg-yellow-100 px-1 rounded">public/data/</code>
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
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
        {/* Decorative circles */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
        <Navbar />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[80vh] relative z-10">
          <Card className="max-w-2xl w-full shadow-2xl border-2 border-yellow-200 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <CardHeader className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg py-8">
              <Trophy className="w-16 h-16 mx-auto mb-4 animate-in zoom-in duration-500 delay-150" />
              <CardTitle className="text-4xl font-bold mb-2 animate-in slide-in-from-top duration-500 delay-300">Quiz</CardTitle>
              <p className="text-yellow-100 animate-in fade-in duration-500 delay-500">Kiểm tra kiến thức của bạn!</p>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                
              
                <div className="text-center animate-in zoom-in duration-500 delay-1400">
                  <div className="bg-white rounded-xl p-6 shadow-md mb-4 border border-orange-200">
                    <p className="text-gray-700 font-bold mb-2 text-xl">🚀 Sẵn sàng thử thách?</p>
                    <p className="text-gray-500 text-sm">Kiểm tra kiến thức về giám sát quyền lực của bạn!</p>
                  </div>
                  <Button 
                    onClick={startGame} 
                    size="lg" 
                    className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 hover:from-red-700 hover:via-orange-700 hover:to-yellow-700 text-white font-bold py-7 px-14 rounded-2xl shadow-2xl text-xl hover:scale-110 hover:shadow-orange-300/50 transition-all duration-300 animate-pulse"
                  >
                    Bắt Đầu Ngay
                    <ChevronRight className="ml-2 h-7 w-7" />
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
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
        <Navbar />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <Card className="max-w-2xl mx-auto shadow-2xl border-2 border-yellow-200 animate-in zoom-in duration-700">
            <CardHeader className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg py-8">
              <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
              <CardTitle className="text-3xl font-bold">Kết quả</CardTitle>
            </CardHeader>
            <CardContent className="p-8 text-center">
              <div className="mb-8 animate-in fade-in slide-in-from-bottom duration-500 delay-300">
                <div className={`text-6xl font-bold mb-2 ${resultColor} animate-in zoom-in duration-500 delay-500`}>
                  {score}/{questions.length}
                </div>
                <p className="text-2xl text-gray-600 mb-4 animate-in fade-in duration-500 delay-700">{resultMessage}</p>
                <div className="text-xl text-gray-500 animate-in fade-in duration-500 delay-900">
                  Điểm số: <span className="font-bold">{percentage.toFixed(0)}%</span>
                </div>
              </div>

              <Progress value={percentage} className="h-4 mb-8 animate-in slide-in-from-left duration-1000 delay-1000" />

              <div className="space-y-4 animate-in fade-in duration-500 delay-1200">
                <Button 
                  onClick={handleRestart} 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 hover:scale-105 transition-all"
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
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
      <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
      <Navbar />
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header với thông tin game */}
        <div className="max-w-4xl mx-auto mb-6 animate-in slide-in-from-top duration-500">
          <div className="flex justify-between items-center bg-white rounded-lg shadow-lg p-4 border-2 border-yellow-200">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-sm text-gray-500 font-semibold">Câu hỏi</p>
                <p className="text-2xl font-bold text-red-600">{currentQuestionIndex + 1}/{questions.length}</p>
              </div>
              <div className="h-10 w-px bg-gray-300"></div>
              <div className="text-center">
                <p className="text-sm text-gray-500 font-semibold">Điểm</p>
                <p className="text-2xl font-bold text-green-600">{score}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className={`h-6 w-6 ${timeLeft <= 3 ? 'text-red-600 animate-pulse' : 'text-orange-600'}`} />
              <span className={`text-3xl font-bold ${timeLeft <= 3 ? 'text-red-600' : 'text-gray-700'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>
          
          <Progress value={progress} className="h-2 mt-4" />
        </div>

        {/* Câu hỏi */}
        <Card className="max-w-4xl mx-auto shadow-2xl border-2 border-yellow-200 animate-in zoom-in duration-500">
          <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg">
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
                  buttonClass += "bg-white border-gray-300 hover:border-red-500 hover:bg-red-50"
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
              <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl border-2 border-yellow-300 shadow-lg">
                  <h4 className="font-bold text-red-800 mb-3 flex items-center text-lg">
                    <span className="mr-2 text-2xl">💡</span>
                    Giải thích chi tiết:
                  </h4>
                  <p className="text-gray-700 leading-relaxed text-base">
                    {currentQuestion.giaiThich || "Đáp án đúng là: " + currentQuestion.dung + ". " + (currentQuestion[`dapAn${currentQuestion.dung}` as keyof Question] as string)}
                  </p>
                </div>
                
                <Button 
                  onClick={handleNext} 
                  className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 hover:scale-105 transition-all shadow-lg"
                  size="lg"
                >
                  {currentQuestionIndex < questions.length - 1 ? (
                    <>
                      Câu tiếp theo
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </>
                  ) : (
                    <>
                      Xem kết quả
                      <Trophy className="ml-2 h-5 w-5" />
                    </>
                  )}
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
