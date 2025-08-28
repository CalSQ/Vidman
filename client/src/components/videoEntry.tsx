import { Link } from "react-aria-components"
import { FaInfoCircle, FaTrash, FaExclamationTriangle } from "react-icons/fa"
import { Button } from "./button"
import { ButtonSize } from "../utils/constants"
import {
  checkMissingFields,
  VideoEntry as VideoEntryType
} from "../types/video.dto"
import defaultThumbnail from "../assets/default-video-thumb.webp"
import { useDeleteVideoEntry } from "../hooks/useDeleteVideoEntry"
import { useContext } from "react"
import { VideoEntryContext } from "../contexts/videoEntryContext"

export function VideoEntry(videoEntry: VideoEntryType) {
  const { updateVideoEntry } = useContext(VideoEntryContext)
  const { mutate: deleteVideoEntry, isPending } = useDeleteVideoEntry()

  const handleNavigation = () => {
    window.open(videoEntry.videoUrl, "_blank")
  }

  const handleDelete = () => {
    deleteVideoEntry({
      platform: videoEntry.platform,
      videoId: videoEntry.videoId
    })
    updateVideoEntry(undefined)
  }

  const handleVideoInfo = () => {
    updateVideoEntry(videoEntry)
  }

  const missingFields = checkMissingFields.filter((field) => !videoEntry[field])

  return (
    <Link
      // href={videoEntry.videoUrl}
      onPress={handleNavigation}
      className="bg-background-secondary rounded-lg flex flex-col gap-2 w-64 cursor-pointer select-none hover:bg-foreground-primary transition-all duration-100 group"
      aria-label={videoEntry.title}
    >
      <div className="relative">
        <img
          src={videoEntry.thumbnail ?? defaultThumbnail}
          className="aspect-video w-full object-cover rounded-t-lg"
        ></img>
        <div className="absolute top-1 right-1 flex flex-row-reverse gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-100">
          <Button
            size={ButtonSize.SM}
            color="text-status-error"
            onPress={handleDelete}
            isDisabled={isPending}
          >
            <FaTrash size={12} />
          </Button>
          <Button size={ButtonSize.SM} onPress={handleVideoInfo}>
            <FaInfoCircle size={12} />
          </Button>
        </div>
      </div>
      <span
        className="text-sm break-words leading-tight px-2 line-clamp-2 font-medium"
        title={videoEntry.title}
      >
        {videoEntry.title}
      </span>
      <div className="flex-grow"></div>
      <div
        onClick={() => window.open(videoEntry.uploaderUrl ?? "", "_blank")}
        className="text-sm break-words leading-tight px-2 pb-2 line-clamp-1 underline select-text hover:text-text-selected flex items-center gap-1"
      >
        <span className="flex items-center min-w-0">
          <span className="truncate" title={videoEntry.uploader ?? ""}>
            {videoEntry.uploader}
          </span>
          {missingFields.length > 0 && (
            <FaExclamationTriangle
              className="flex-shrink-0 ml-1 text-status-error"
              title={`Missing ${missingFields.join(", ")}`}
            />
          )}
        </span>
      </div>
    </Link>
  )
}

export const LoadingVideoEntry = ({ videoUrl }: { videoUrl: string }) => (
  <div className="bg-background-secondary rounded-lg flex flex-col gap-2 w-64 animate-pulse select-none">
    <div className="aspect-video w-full bg-foreground-primary rounded-t-lg flex items-center justify-center text-center">
      <a className="text-sm text-text-primary" href={videoUrl} target="_blank">
        {videoUrl}
      </a>
    </div>
    <div className="px-2 space-y-1">
      <div className="h-4 bg-foreground-primary rounded w-3/4" />
      <div className="h-4 bg-foreground-primary rounded w-1/2" />
    </div>
    <div className="flex-grow"></div>
    <div className="px-2 pb-2">
      <div className="h-4 bg-foreground-primary rounded w-2/3" />
    </div>
  </div>
)
