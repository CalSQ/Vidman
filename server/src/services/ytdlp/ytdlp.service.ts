import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { execSync } from 'child_process';
import { platformTransformers } from './transformers';
import { YTDlpInfo, IYTDlpService } from 'src/interfaces/ytdlp';

@Injectable()
export class YtDlpService implements IYTDlpService {
  async getVideoInfo(url: string) {
    let info: YTDlpInfo | undefined;

    try {
      const rawJson = execSync(`yt-dlp -J "${url}"`).toString();
      info = JSON.parse(rawJson) as YTDlpInfo;
    } catch (err) {
      throw new InternalServerErrorException({
        message: 'Failed to get video info',
        cause: 'yt-dlp encountered an error',
        data: url,
      });
    }

    try {
      const transformer = platformTransformers[info.webpage_url_domain];
      if (transformer) info = await transformer(info);
    } catch (err) {
      // Implement fallback logic for unsupported platforms
      console.error('Error transforming video info', err);
    }

    const ytdlpInfo = {
      webpage_url: url,
      uploader_url: info.uploader_url,
      uploader_id: info.uploader_id,
      webpage_url_domain: info.webpage_url_domain,
      uploader: info.uploader,
      title: info.title,
      id: info.id,
      thumbnail: info.thumbnail,
    } as YTDlpInfo;

    return ytdlpInfo;
  }

  getSupportedPlatforms(): string[] {
    return Object.keys(platformTransformers);
  }

  downloadVideo(url: string) {}
}
