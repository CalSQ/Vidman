import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './services/prisma/prisma.module';
import { VideoModule } from './routes/video/video.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath:
        process.env.NODE_ENV === 'development' ? '.env' : '.env.prod',
    }),
    PrismaModule,
    VideoModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}
