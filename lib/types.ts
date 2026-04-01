export interface Friend {
  id: string
  name: string
  color: string
  glowColor: string
  message: string
  avatar: string
}

export interface MediaItem {
  id: string
  type: 'image' | 'video' | 'audio'
  src: string
  caption: string
}

export interface CountdownConfig {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export interface BirthdayConfig {
  name: string
  date: string
  fromMessage: string
  friends: Friend[]
  memories: MediaItem[]
}
