import type { BirthdayConfig } from './types'

export const BIRTHDAY_CONFIG: BirthdayConfig = {
  name: "[Name]",
  date: "2025-12-31",
  fromMessage: "Con amor, tus amigos",

  friends: [
    {
      id: "jorge",
      name: "Jorge",
      color: "#000000",
      glowColor: "#444444",
      message: "[Placeholder message from Jorge]",
      avatar: "/avatars/jorge.jpg",
    },
    {
      id: "eduardo",
      name: "Eduardo",
      color: "#ED21AF",
      glowColor: "#ED21AF",
      message: "[Placeholder message from Eduardo]",
      avatar: "/avatars/eduardo.jpg",
    },
    {
      id: "dariel",
      name: "Dariel",
      color: "#780BF4",
      glowColor: "#780BF4",
      message: "[Placeholder message from Dariel]",
      avatar: "/avatars/dariel.jpg",
    },
    {
      id: "nicolas",
      name: "Nicolás Mondragón",
      color: "#960202",
      glowColor: "#960202",
      message: "[Placeholder message from Nicolás]",
      avatar: "/avatars/nicolas.jpg",
    },
  ],

  memories: [
    { id: "m1", type: "image", src: "/memories/photo1.jpg", caption: "Caption here" },
    { id: "m2", type: "video", src: "/memories/video1.mp4", caption: "Caption here" },
    { id: "m3", type: "audio", src: "/memories/audio1.mp3", caption: "Caption here" },
    { id: "m4", type: "image", src: "/memories/photo2.jpg", caption: "Caption here" },
    { id: "m5", type: "image", src: "/memories/photo3.jpg", caption: "Caption here" },
  ],
}
