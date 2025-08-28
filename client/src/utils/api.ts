import axios, { AxiosRequestConfig } from "axios"
import { API_ENDPOINTS } from "./constants"
import {
  VideoEntry,
  VideoEntryAddDto,
  VideoEntryGetDto,
  VideoQueryDto
} from "../types/video.dto"
import { stringify } from "qs"

const ReqConf: AxiosRequestConfig = {
  withCredentials: true,
  headers: {
    "x-api-key": import.meta.env.VITE_API_KEY ?? ""
  },
  paramsSerializer: (params) => stringify(params, { arrayFormat: "comma" })
}

export const addVideoEntry = async (entry: VideoEntryAddDto) => {
  return (
    await axios.post<VideoEntry>(API_ENDPOINTS.ADD_VIDEO_ENTRY, entry, ReqConf)
  ).data
}

export const getVideoEntry = async (entry: VideoEntryGetDto) => {
  return (
    await axios.get<VideoEntry>(API_ENDPOINTS.GET_VIDEO_ENTRY, {
      params: entry,
      ...ReqConf
    })
  ).data
}

export const deleteVideoEntry = async (entry: VideoEntryGetDto) => {
  return (
    await axios.delete<VideoEntry>(API_ENDPOINTS.DELETE_VIDEO_ENTRY, {
      ...ReqConf,
      data: entry
    })
  ).data
}

export const getVideoEntries = async (query: VideoQueryDto) => {
  return (
    await axios.get<VideoEntry[]>(API_ENDPOINTS.GET_VIDEO_ENTRIES, {
      params: query,
      ...ReqConf
    })
  ).data
}
