import { useQuery } from "@tanstack/react-query"
import { getVideoEntries } from "../utils/api"
import { VideoQueryDto } from "../types/video.dto"

export const useGetVideoEntries = (filters: VideoQueryDto = {}) =>
  useQuery({
    queryKey: ["video-entries", filters],
    queryFn: () => getVideoEntries(filters),
    retry: 0
  })
