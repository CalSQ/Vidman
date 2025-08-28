import { useMutation } from "@tanstack/react-query"
import { getVideoEntry } from "../utils/api"

export const useGetVideoEntry = () =>
  useMutation({
    mutationFn: getVideoEntry,
    retry: 0
  })
