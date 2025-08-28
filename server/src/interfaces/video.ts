import { Prisma } from '@prisma/client';
import {
  VideoEntryAddDto,
  VideoEntryGetDto,
  VideoQueryDto,
} from 'src/validation/video.dto';
import { YTDlpInfo } from './ytdlp';

export interface IVideoService {
  addVideoEntry(
    videoEntryRef: VideoEntryAddDto,
  ): Promise<Prisma.VideoEntryGetPayload<unknown>>;
  getVideoEntry(
    videoEntryRef: VideoEntryGetDto,
  ): Promise<Prisma.VideoEntryGetPayload<unknown>>;
  getVideoEntries(
    query: VideoQueryDto,
  ): Promise<Prisma.VideoEntryGetPayload<unknown>[]>;
  deleteVideoEntry(
    videoEntryRef: VideoEntryGetDto,
  ): Promise<Prisma.VideoEntryGetPayload<unknown>>;
  convertToVideoEntry(info: YTDlpInfo): Prisma.VideoEntryCreateInput;
  createVideoEntry(
    videoEntryData: Prisma.VideoEntryCreateInput,
  ): Promise<unknown>;
  downloadVideoEntries(videoEntryRefs: VideoEntryGetDto[]): unknown;
}
