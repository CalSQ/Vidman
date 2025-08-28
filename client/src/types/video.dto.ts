export interface VideoEntryAddDto {
  videoUrl: string
}

export interface VideoEntryGetDto {
  videoId: string
  platform: string
}

export interface VideoQueryDto {
  status?: string[]
  platform?: string
  uploader?: string
}

export interface VideoEntry {
  id: number
  title: string
  videoUrl: string
  videoId: string
  thumbnail: string | undefined
  uploader: string | undefined
  uploaderUrl: string | undefined
  uploaderId: string | undefined
  platform: string
  status: string
  path: string | undefined
  errorMessage: string | undefined
  createdAt: string
}

export const checkMissingFields: (keyof VideoEntry)[] = [
  "uploader",
  "uploaderUrl",
  "uploaderId",
  "thumbnail"
]
