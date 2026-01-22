import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey)

// Types
export interface Player {
  id: string
  player_name: string
  score: number
  time_finished: number
  created_at: string
}

export interface GameSession {
  id: string
  code: string
  host_name: string
  is_active: boolean
  started: boolean
  current_question: number
  created_at: string
}

export interface RoomPlayer {
  id: string
  session_id: string
  player_name: string
  is_ready: boolean
  is_host: boolean
  joined_at: string
}

export interface PlayerAnswer {
  id: string
  session_id: string
  player_name: string
  question_index: number
  answer: string
  is_correct: boolean
  time_taken: number
  created_at: string
}