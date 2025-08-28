import {
  FaArrowCircleDown,
  FaExclamationTriangle,
  FaFilter
} from "react-icons/fa"
import { Textbox } from "../components/textbox"
import { Button } from "../components/button"
import { useGetVideoEntries } from "../hooks/useGetVideoEntries"
import { LoadingVideoEntry, VideoEntry } from "../components/videoEntry"
import { useContext, useState, useEffect, useRef } from "react"
import { useAddVideoEntry } from "../hooks/useAddVideoEntry"
import { DetailPanel } from "../components/detailPanel"
import { VideoEntryContext } from "../contexts/videoEntryContext"

export function QueuePage() {
  // Contexts & Refs
  const { videoEntry } = useContext(VideoEntryContext)
  const urlInputRef = useRef<HTMLInputElement>(null)

  // Queries
  const { data: videoEntries } = useGetVideoEntries({
    status: ["queued", "processing"]
  })
  const { mutate: addVideo } = useAddVideoEntry()

  // States
  const [url, setUrl] = useState<string>("")

  // Effects
  useEffect(() => {
    const handleKeyPress = async (event: KeyboardEvent) => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey) {
        event.preventDefault()
        urlInputRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyPress)
    return () => document.removeEventListener("keydown", handleKeyPress)
  }, [])

  // Handlers
  const handleSubmitEntry = async () => {}

  console.log(videoEntries)

  return (
    <div className="flex flex-row w-full h-full">
      <div className="grow flex flex-col gap-4 p-4">
        {/* Top bar */}
        <section className="w-full h-10 flex flex-row items-center gap-2 sticky top-0">
          <Textbox
            ref={urlInputRef}
            placeholder="'/' to enter URL to import"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onSubmitInput={handleSubmitEntry}
          />
          <Button label="Filter">
            <FaFilter />
          </Button>
          <Button label="Select" />
          <Button label="Download" color="status-success">
            <FaArrowCircleDown />
          </Button>
        </section>

        {/* Centered Section (Loading, Error, No entries) */}
        {/* Flow Section (Pending, Entries) */}
        <section className="w-full flex flex-wrap gap-2"></section>
      </div>

      {videoEntry && <DetailPanel key={videoEntry.id} {...videoEntry} />}
    </div>
  )
}
