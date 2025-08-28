import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../services/prisma/prisma.service';
import { IVideoService } from '../../interfaces/video';
import { IYTDlpService, YTDlpInfo } from 'src/interfaces/ytdlp';
import { PrismaErrorCodes, SERVICES, VideoStatus } from 'src/util/constants';
import {
  VideoEntryAddDto,
  VideoEntryGetDto,
  VideoQueryDto,
} from 'src/validation/video.dto';
import { Prisma } from '@prisma/client';
import { ErrorResponse } from 'src/interfaces/error';

@Injectable()
export class VideoService implements IVideoService {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(SERVICES.YTDLP) private readonly ytdlpService: IYTDlpService,
  ) {}

  async addVideoEntry(videoEntryRef: VideoEntryAddDto) {
    const ytdlpInfo = await this.ytdlpService.getVideoInfo(
      videoEntryRef.videoUrl,
    );

    const videoEntryData = this.convertToVideoEntry(ytdlpInfo);
    const videoEntry = await this.createVideoEntry(videoEntryData);

    return videoEntry;
  }

  async getVideoEntry(videoEntryRef: VideoEntryGetDto) {
    try {
      const videoEntry = await this.prisma.videoEntry.findUnique({
        where: {
          platform_videoId: {
            platform: videoEntryRef.platform,
            videoId: videoEntryRef.videoId,
          },
        },
      });
      if (!videoEntry) throw new Error('Video entry not found in database');
      return videoEntry;
    } catch (err: unknown) {
      const errorResponse: ErrorResponse = {
        message: 'Failed to get video entry',
        cause: err instanceof Error ? err.message : 'Unknown',
        data: videoEntryRef,
      };
      throw new NotFoundException(errorResponse);
    }
  }

  async getVideoEntries(query: VideoQueryDto) {
    const where: Prisma.VideoEntryWhereInput = {};

    if (query.status) {
      where.status = { in: query.status };
    }

    const videoEntries = await this.prisma.videoEntry.findMany({
      where,
      orderBy: {
        id: 'desc',
      },
    });
    return videoEntries;
  }

  async deleteVideoEntry(videoEntryRef: VideoEntryGetDto) {
    try {
      const videoEntry = await this.prisma.videoEntry.delete({
        where: {
          platform_videoId: {
            platform: videoEntryRef.platform,
            videoId: videoEntryRef.videoId,
          },
        },
      });
      return videoEntry;
    } catch (err: unknown) {
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if ((err.code as PrismaErrorCodes) === PrismaErrorCodes.NOT_FOUND) {
          throw new NotFoundException({
            message: 'Failed to delete video entry',
            cause: 'Video entry not found in database',
            data: videoEntryRef,
          });
        }
      } else {
        const errorResponse: ErrorResponse = {
          message: 'Failed to delete video entry',
          cause: err instanceof Error ? err.message : 'Unknown',
          data: videoEntryRef,
        };
        // Logger service implementation here
        throw new InternalServerErrorException(errorResponse);
      }
    }
  }

  convertToVideoEntry(info: YTDlpInfo): Prisma.VideoEntryCreateInput {
    if (
      !info?.title ||
      !info?.webpage_url ||
      !info?.id ||
      !info?.webpage_url_domain
    ) {
      throw new InternalServerErrorException({
        message: 'Missing required video metadata',
        data: info,
      });
    }

    const videoEntryData = {
      title: info.title.trim(),
      videoUrl: info.webpage_url,
      videoId: info.id,
      thumbnail: info.thumbnail ?? undefined,

      uploader: info.uploader ?? undefined,
      uploaderUrl: info.uploader_url ?? undefined,
      uploaderId: info.uploader_id ?? undefined,

      platform: info.webpage_url_domain,
      status: VideoStatus.QUEUED,
      path: undefined,
      errorMessage: undefined,
    };

    return videoEntryData;
  }

  async createVideoEntry(videoEntryData: Prisma.VideoEntryCreateInput) {
    try {
      const videoEntry = await this.prisma.videoEntry.create({
        data: videoEntryData,
      });
      return videoEntry;
    } catch (err: unknown) {
      const errorResponse: ErrorResponse = {
        message: 'Failed to create video entry',
        cause:
          err instanceof Prisma.PrismaClientKnownRequestError &&
          (err.code as PrismaErrorCodes) ===
            PrismaErrorCodes.UNIQUE_CONSTRAINT_VIOLATION
            ? 'Video entry already exists in database'
            : 'Unknown',
        data: videoEntryData,
      };
      throw new InternalServerErrorException(errorResponse);
    }
  }

  downloadVideoEntries(videoEntryRefs: VideoEntryGetDto[]) {
    console.log(videoEntryRefs);
  }
}
