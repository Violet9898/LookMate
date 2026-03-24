export interface Profile {
  id: string
  name: string
  age: number
  gender: string
  bio: string
  photo_url: string
  rating: number
  rating_breakdown: RatingBreakdown
  created_at: string
}

export interface RatingBreakdown {
  hair: number
  eyes: number
  nose: number
  lips: number
  structure: number
  skin: number
  overall: number
  summary: string
}

export interface Match {
  id: string
  user1_id: string
  user2_id: string
  created_at: string
  other_profile?: Profile
}

export interface Message {
  id: string
  match_id: string
  sender_id: string
  content: string
  created_at: string
}

export interface Swipe {
  id: string
  swiper_id: string
  swiped_id: string
  direction: 'like' | 'pass'
}
