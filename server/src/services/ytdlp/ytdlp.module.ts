import { Module } from '@nestjs/common';
import { YtDlpService } from './ytdlp.service';
import { SERVICES } from 'src/util/constants';

@Module({
  controllers: [],
  providers: [
    {
      provide: SERVICES.YTDLP,
      useClass: YtDlpService,
    },
  ],
  exports: [
    {
      provide: SERVICES.YTDLP,
      useClass: YtDlpService,
    },
  ],
})
export class YTDlpModule {}
