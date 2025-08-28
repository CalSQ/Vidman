import { FaArrowCircleDown, FaEdit } from "react-icons/fa"
import defaultThumbnail from "../assets/default-video-thumb.webp"
import { VideoEntry } from "../types/video.dto"
import { ButtonSize, VideoEntryFieldFormats } from "../utils/constants"
import { Button as AriaButton } from "react-aria-components"
import { Button } from "./button"
import { useContext } from "react"
import { VideoEntryContext } from "../contexts/videoEntryContext"
import { formatDate } from "../utils/helpers"

type VideoEntryFieldProps = {
  field: VideoEntryFieldFormats
  value: string | undefined
  canEdit?: boolean
}

const VideoEntryField = ({ field, value, canEdit }: VideoEntryFieldProps) => {
  const fieldValue = value ?? "Unknown"
  return (
    <li className="flex flex-col">
      <span className="text-text-selected font-semibold">{field}</span>
      <span
        className={"flex flex-row gap-4 items-center justify-between"}
        title={fieldValue}
      >
        <span
          className={`${
            value ? "text-text-primary" : "text-status-error"
          } break-words leading-tight truncate flex-1`}
        >
          {fieldValue}
        </span>
        {canEdit && (
          <AriaButton
            onPress={() => console.log("clicked")}
            className="cursor-pointer"
            aria-label="edit field"
          >
            <FaEdit />
          </AriaButton>
        )}
      </span>
    </li>
  )
}

export const DetailPanel = (videoEntry: VideoEntry) => {
  const { updateVideoEntry } = useContext(VideoEntryContext)

  return (
    <div className="w-92 h-full bg-background-secondary flex flex-col p-4 gap-2">
      <img
        src={videoEntry.thumbnail ?? defaultThumbnail}
        className="aspect-video w-full object-cover rounded-lg"
      ></img>
      <ol className="flex flex-col gap-2">
        <VideoEntryField
          field={VideoEntryFieldFormats.title}
          value={videoEntry.title}
          canEdit
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.videoUrl}
          value={videoEntry.videoUrl}
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.videoId}
          value={videoEntry.videoId}
          canEdit
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.uploader}
          value={videoEntry.uploader}
          canEdit
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.uploaderUrl}
          value={videoEntry.uploaderUrl}
          canEdit
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.uploaderId}
          value={videoEntry.uploaderId}
          canEdit
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.platform}
          value={videoEntry.platform}
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.status}
          value={videoEntry.status}
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.path}
          value={videoEntry.path}
        />
        <VideoEntryField
          field={VideoEntryFieldFormats.createdAt}
          value={formatDate(new Date(videoEntry.createdAt))}
        />
      </ol>
      <ol className="mt-auto flex flex-row gap-3 justify-end">
        <Button
          label="Close"
          color="text-status-error"
          size={ButtonSize.MD}
          onPress={() => updateVideoEntry(undefined)}
          invert
        />
        <Button
          label="Save"
          color="text-status-success"
          size={ButtonSize.MD}
          invert
        >
          <FaArrowCircleDown />
        </Button>
      </ol>
    </div>
  )
}
