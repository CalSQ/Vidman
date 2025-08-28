import { Module } from '@nestjs/common';
import { VideoService } from './video.service';
import { VideoController } from './video.controller';
import { YTDlpModule } from 'src/services/ytdlp/ytdlp.module';
import { SERVICES } from 'src/util/constants';

@Module({
  imports: [YTDlpModule],
  controllers: [VideoController],
  providers: [
    {
      provide: SERVICES.VIDEO,
      useClass: VideoService,
    },
  ],
  exports: [],
})
export class VideoModule {}
