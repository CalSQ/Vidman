import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addVideoEntry } from "../utils/api"

export const useAddVideoEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: addVideoEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["video-entries"] })
    },
    retry: 0
  })
}
