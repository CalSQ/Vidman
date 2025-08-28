export const BASE_ENDPOINT: string = "http://localhost:3000/api/"

export const API_ENDPOINTS = {
  ADD_VIDEO_ENTRY: BASE_ENDPOINT + "video/entry",
  GET_VIDEO_ENTRY: BASE_ENDPOINT + "video/entry",
  DELETE_VIDEO_ENTRY: BASE_ENDPOINT + "video/entry",
  GET_VIDEO_ENTRIES: BASE_ENDPOINT + "video/entries"
}

export enum ButtonSize {
  SM = "p-2 text-xs",
  MD = "p-3 text-sm",
  LG = "p-4 text-base"
}

export enum VideoEntryFieldFormats {
  id = "ID",
  title = "Title",
  videoUrl = "Video URL",
  videoId = "Video ID",
  thumbnail = "Thumbnail",
  uploader = "Uploader",
  uploaderUrl = "Uploader URL",
  uploaderId = "Uploader ID",
  platform = "Platform",
  status = "Status",
  path = "Path",
  errorMessage = "Error",
  createdAt = "Created At"
}
