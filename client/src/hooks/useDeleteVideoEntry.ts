import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteVideoEntry } from "../utils/api"

export const useDeleteVideoEntry = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteVideoEntry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["video-entries"] })
    },
    retry: 0
  })
}
