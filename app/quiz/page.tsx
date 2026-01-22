"use client"

import { useState, useEffect, useCallback } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Clock, Trophy, ChevronRight, RotateCcw, Users, Medal, Crown, CheckCircle, Copy, Check } from "lucide-react"
import { supabase, type Player, type RoomPlayer } from "@/lib/supabase"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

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
  
  // Multiplayer states
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [playerName, setPlayerName] = useState("")
  const [gameCode, setGameCode] = useState("")
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isHost, setIsHost] = useState(false)
  const [roomPlayers, setRoomPlayers] = useState<RoomPlayer[]>([])
  const [leaderboard, setLeaderboard] = useState<Player[]>([])
  const [startTime, setStartTime] = useState<number | null>(null)
  const [inLobby, setInLobby] = useState(false)
  const [copied, setCopied] = useState(false)

  // Load questions
  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await fetch("/data/questions.json")
        if (!response.ok) {
          throw new Error("Không thể tải file câu hỏi")
        }
        
        const data: Question[] = await response.json()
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
    if (!gameStarted || isAnswered || showResult || inLobby) return

    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      handleAnswer("")
    }
  }, [timeLeft, gameStarted, isAnswered, showResult, inLobby])

  const loadRoomPlayers = useCallback(async () => {
    if (!sessionId) return

    const { data, error } = await supabase
      .from('room_players')
      .select('*')
      .eq('session_id', sessionId)
      .order('joined_at', { ascending: true })

    if (error) {
      console.error('Error loading players:', error)
    } else {
      console.log('Loaded players:', data)
      setRoomPlayers(data || [])
    }
  }, [sessionId])

  const loadLeaderboard = useCallback(async () => {
    if (!sessionId) return

    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .eq('session_id', sessionId)
      .order('score', { ascending: false })
      .order('time_finished', { ascending: true })
      .limit(10)

    if (error) {
      console.error('Error loading leaderboard:', error)
    } else {
      setLeaderboard(data || [])
    }
  }, [sessionId])

  const checkGameStatus = useCallback(async () => {
    if (!sessionId || !inLobby) return

    const { data, error } = await supabase
      .from('game_sessions')
      .select('started, current_question')
      .eq('id', sessionId)
      .single()

    if (error) {
      console.error('Error checking game status:', error)
      return
    }

    if (data?.started && inLobby) {
      console.log('Game started! Transitioning from lobby...')
      startGame()
    }
  }, [sessionId, inLobby])

  // Polling for updates (more reliable than realtime)
  useEffect(() => {
    if (!sessionId) return

    console.log('Setting up polling for session:', sessionId)

    // Poll every 1 second
    const interval = setInterval(() => {
      loadRoomPlayers()
      checkGameStatus()
      if (showResult) {
        loadLeaderboard()
      }
    }, 1000)

    // Initial load
    loadRoomPlayers()
    loadLeaderboard()

    return () => {
      clearInterval(interval)
    }
  }, [sessionId, inLobby, showResult, loadRoomPlayers, loadLeaderboard, checkGameStatus])

  // Realtime subscriptions (as backup)
  useEffect(() => {
    if (!sessionId) return

    console.log('Setting up realtime subscriptions for session:', sessionId)

    const channel = supabase
      .channel(`game-room-${sessionId}`, {
        config: {
          broadcast: { self: true },
          presence: { key: sessionId },
        },
      })
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'room_players',
          filter: `session_id=eq.${sessionId}`,
        },
        (payload) => {
          console.log('Room players changed:', payload)
          loadRoomPlayers()
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'game_sessions',
          filter: `id=eq.${sessionId}`,
        },
        (payload) => {
          console.log('Session updated:', payload)
          const session = payload.new as any
          
          if (session.started && inLobby) {
            console.log('Realtime: Game started!')
            startGame()
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'leaderboard',
          filter: `session_id=eq.${sessionId}`,
        },
        (payload) => {
          console.log('Leaderboard updated:', payload)
          loadLeaderboard()
        }
      )
      .subscribe((status) => {
        console.log('Channel status:', status)
      })

    return () => {
      console.log('Cleaning up channel...')
      supabase.removeChannel(channel)
    }
  }, [sessionId, inLobby, loadRoomPlayers, loadLeaderboard])

  const createOrJoinGame = async () => {
    if (!playerName.trim()) {
      alert("Vui lòng nhập tên của bạn!")
      return
    }

    try {
      if (gameCode.trim()) {
        // Join existing game
        const { data: sessionData, error: sessionError } = await supabase
          .from('game_sessions')
          .select('id, started')
          .eq('code', gameCode.trim().toUpperCase())
          .eq('is_active', true)
          .single()

        if (sessionError || !sessionData) {
          alert("Không tìm thấy phòng game!")
          console.error('Session error:', sessionError)
          return
        }

        if (sessionData.started) {
          alert("Game đã bắt đầu, không thể tham gia!")
          return
        }

        // Check if player name already exists in room
        const { data: existingPlayer } = await supabase
          .from('room_players')
          .select('id')
          .eq('session_id', sessionData.id)
          .eq('player_name', playerName.trim())
          .single()

        if (existingPlayer) {
          alert("Tên này đã được sử dụng trong phòng!")
          return
        }

        // Add player to room
        const { error: playerError } = await supabase
          .from('room_players')
          .insert({
            session_id: sessionData.id,
            player_name: playerName.trim(),
            is_host: false
          })

        if (playerError) {
          alert("Lỗi tham gia phòng!")
          console.error('Player error:', playerError)
          return
        }

        setSessionId(sessionData.id)
        setIsHost(false)
        setInLobby(true)
        setGameCode(gameCode.trim().toUpperCase())
      } else {
        // Create new game
        const code = Math.random().toString(36).substring(2, 8).toUpperCase()
        
        const { data: sessionData, error: sessionError } = await supabase
          .from('game_sessions')
          .insert({ 
            code,
            host_name: playerName.trim(),
            started: false,
            current_question: 0
          })
          .select()
          .single()

        if (sessionError || !sessionData) {
          alert("Lỗi tạo phòng game!")
          console.error('Session error:', sessionError)
          return
        }

        // Add host as player
        const { error: playerError } = await supabase
          .from('room_players')
          .insert({
            session_id: sessionData.id,
            player_name: playerName.trim(),
            is_host: true
          })

        if (playerError) {
          alert("Lỗi tạo phòng!")
          console.error('Player error:', playerError)
          return
        }

        setSessionId(sessionData.id)
        setGameCode(code)
        setIsHost(true)
        setInLobby(true)
      }

      setShowJoinModal(false)
    } catch (err) {
      console.error('Error:', err)
      alert("Có lỗi xảy ra!")
    }
  }

  const startGameAsHost = async () => {
    if (!sessionId || !isHost) return
    
    if (roomPlayers.length < 2) {
      alert("Cần ít nhất 2 người chơi để bắt đầu!")
      return
    }

    console.log('Host starting game for session:', sessionId)

    // Update session to started
    const { error } = await supabase
      .from('game_sessions')
      .update({ 
        started: true,
        current_question: 0
      })
      .eq('id', sessionId)

    if (error) {
      console.error('Error starting game:', error)
      alert("Lỗi khởi động game!")
      return
    }

    console.log('Game started successfully')
    // Host also starts immediately
    startGame()
  }

  const startGame = () => {
    console.log('Starting game...')
    setInLobby(false)
    setGameStarted(true)
    setStartTime(Date.now())
    setTimeLeft(10)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setScore(0)
  }

  const saveScore = async () => {
    if (!sessionId || !playerName || !startTime) return

    const timeTaken = Math.floor((Date.now() - startTime) / 1000)

    const { error } = await supabase
      .from('leaderboard')
      .insert({
        session_id: sessionId,
        player_name: playerName,
        score: score,
        time_finished: timeTaken
      })

    if (error) {
      console.error('Error saving score:', error)
    } else {
      await loadLeaderboard()
    }
  }

  const handleAnswer = (answer: string) => {
    if (isAnswered) return

    setSelectedAnswer(answer)
    setIsAnswered(true)

    const currentQuestion = questions[currentQuestionIndex]
    if (answer === currentQuestion.dung) {
      setScore(score + 1)
    }
  }

  const handleNext = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1
      
      setCurrentQuestionIndex(nextIndex)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setTimeLeft(10)
    } else {
      setShowResult(true)
      if (sessionId) {
        saveScore()
      }
    }
  }

  const handleRestart = async () => {
    // Clean up current session
    if (sessionId) {
      await supabase
        .from('game_sessions')
        .update({ is_active: false })
        .eq('id', sessionId)
    }

    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    setQuestions(shuffled)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setTimeLeft(10)
    setIsAnswered(false)
    setGameStarted(false)
    setShowJoinModal(false)
    setSessionId(null)
    setStartTime(null)
    setIsHost(false)
    setInLobby(false)
    setGameCode("")
    setPlayerName("")
    setRoomPlayers([])
  }

  const copyGameCode = () => {
    navigator.clipboard.writeText(gameCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Loading state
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

  // Error state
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

  // Lobby screen
  if (inLobby) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
        <Navbar />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <Card className="max-w-2xl mx-auto shadow-2xl border-2 border-yellow-200">
            <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">
                    {isHost ? '🎮 Phòng của bạn' : '🎮 Phòng chờ'}
                  </CardTitle>
                  <p className="text-yellow-100">
                    {isHost ? 'Chờ người chơi tham gia...' : 'Chờ host bắt đầu game...'}
                  </p>
                </div>
                {isHost && (
                  <Crown className="h-12 w-12 text-yellow-300" />
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {/* Game Code */}
              <div className="mb-6 p-4 bg-yellow-100 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-2">Mã phòng:</p>
                <div className="flex items-center justify-center gap-2">
                  <p className="text-4xl font-bold text-orange-600">{gameCode}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={copyGameCode}
                    className="ml-2"
                  >
                    {copied ? <Check className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-2">Chia sẻ mã này với bạn bè!</p>
              </div>

              <Separator className="my-4" />

              {/* Players List */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-3 flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Người chơi ({roomPlayers.length})
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {roomPlayers.map((player) => (
                    <div 
                      key={player.id}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border animate-in fade-in slide-in-from-left duration-300"
                    >
                      <div className="flex items-center space-x-2">
                        {player.is_host && <Crown className="h-5 w-5 text-yellow-500" />}
                        <span className="font-medium">{player.player_name}</span>
                        {player.is_host && (
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                            Host
                          </Badge>
                        )}
                      </div>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Start Button (Host only) */}
              {isHost && (
                <div className="space-y-2">
                  <Button 
                    onClick={startGameAsHost}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-6 text-lg"
                    disabled={roomPlayers.length < 2}
                  >
                    Bắt đầu game
                  </Button>
                  {roomPlayers.length < 2 && (
                    <p className="text-sm text-center text-orange-600">
                      Cần ít nhất 2 người chơi
                    </p>
                  )}
                </div>
              )}

              {!isHost && (
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800">⏳ Đang chờ host bắt đầu...</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  // Start menu - CHỈ HIỆN NÚT CHƠI VỚI BẠN BÈ
  if (!gameStarted && !showJoinModal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
        <Navbar />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[80vh] relative z-10">
          <Card className="max-w-2xl w-full shadow-2xl border-2 border-yellow-200 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <CardHeader className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg py-8">
              <Trophy className="w-16 h-16 mx-auto mb-4 animate-in zoom-in duration-500 delay-150" />
              <CardTitle className="text-4xl font-bold mb-2 animate-in slide-in-from-top duration-500 delay-300">Quiz Game</CardTitle>
              <p className="text-yellow-100 animate-in fade-in duration-500 delay-500">Thi đua cùng bạn bè!</p>
            </CardHeader>
            <CardContent className="p-8">
              <Button 
                onClick={() => setShowJoinModal(true)} 
                size="lg" 
                className="w-full bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600 hover:from-red-700 hover:via-orange-700 hover:to-yellow-700 text-white font-bold py-8 px-14 rounded-2xl shadow-2xl text-2xl hover:scale-105 transition-all"
              >
                <Users className="mr-3 h-8 w-8" />
                Chơi ngay
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  // Join modal
  if (showJoinModal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
        <Navbar />
        <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[80vh] relative z-10">
          <Card className="max-w-md w-full shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg">
              <CardTitle className="text-2xl">Tham gia game</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tên của bạn *</label>
                <Input
                  placeholder="Nhập tên..."
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  maxLength={20}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Mã phòng (để trống nếu tạo mới)</label>
                <Input
                  placeholder="VD: ABC123"
                  value={gameCode}
                  onChange={(e) => setGameCode(e.target.value.toUpperCase())}
                  maxLength={6}
                />
              </div>

              <Button 
                onClick={createOrJoinGame} 
                className="w-full bg-gradient-to-r from-red-600 to-orange-600"
                disabled={!playerName.trim()}
              >
                {gameCode.trim() ? 'Tham gia phòng' : 'Tạo phòng mới'}
              </Button>

              <Button 
                onClick={() => setShowJoinModal(false)} 
                variant="ghost"
                className="w-full"
              >
                Quay lại
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    )
  }

  // Result screen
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
        <Navbar />
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {/* Result Card */}
            <Card className="shadow-2xl border-2 border-yellow-200">
              <CardHeader className="text-center bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg py-8">
                <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
                <CardTitle className="text-3xl font-bold">Kết quả của bạn</CardTitle>
              </CardHeader>
              <CardContent className="p-8 text-center">
                {sessionId && gameCode && (
                  <div className="mb-4 p-3 bg-yellow-100 rounded-lg">
                    <p className="text-sm text-gray-600">Mã phòng:</p>
                    <p className="text-2xl font-bold text-orange-600">{gameCode}</p>
                  </div>
                )}
                
                <div className={`text-6xl font-bold mb-2 ${resultColor}`}>
                  {score}/{questions.length}
                </div>
                <p className="text-2xl text-gray-600 mb-4">{resultMessage}</p>
                <Progress value={percentage} className="h-4 mb-8" />

                <div className="space-y-4">
                  <Button 
                    onClick={handleRestart} 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-red-600 to-orange-600"
                  >
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Chơi lại
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            {sessionId && (
              <Card className="shadow-2xl border-2 border-yellow-200">
                <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
                  <CardTitle className="text-2xl flex items-center">
                    <Medal className="mr-2" />
                    Bảng xếp hạng
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {leaderboard.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="h-16 w-16 mx-auto text-gray-300 mb-3" />
                      <p className="text-gray-500">Chờ người chơi khác hoàn thành...</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {leaderboard.map((player, index) => (
                        <div 
                          key={player.id}
                          className={`flex items-center justify-between p-3 rounded-lg animate-in fade-in slide-in-from-right duration-300 ${
                            index === 0 ? 'bg-yellow-100 border-2 border-yellow-400' :
                            index === 1 ? 'bg-gray-100 border-2 border-gray-400' :
                            index === 2 ? 'bg-orange-100 border-2 border-orange-400' :
                            'bg-white border border-gray-200'
                          }`}
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                              index === 0 ? 'bg-yellow-400 text-yellow-900' :
                              index === 1 ? 'bg-gray-400 text-gray-900' :
                              index === 2 ? 'bg-orange-400 text-orange-900' :
                              'bg-gray-200 text-gray-700'
                            }`}>
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-semibold">{player.player_name}</p>
                              <p className="text-xs text-gray-500">{player.time_finished}s</p>
                            </div>
                          </div>
                          <div className="text-xl font-bold text-green-600">
                            {player.score}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Quiz screen
  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden pt-20">
      <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-red-200/20 rounded-full blur-3xl animate-pulse"></div>
      <Navbar />
      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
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

        {/* Question Card */}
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
