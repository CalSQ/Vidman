import { createContext } from "react"
import { VideoEntry } from "../types/video.dto"

type VideoEntryContextType = {
  videoEntry?: VideoEntry
  updateVideoEntry: (videoEntry?: VideoEntry) => void
}

export const VideoEntryContext = createContext<VideoEntryContextType>({
  updateVideoEntry: () => {}
})
