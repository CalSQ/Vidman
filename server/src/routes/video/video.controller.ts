import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  ParseArrayPipe,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  VideoEntryAddDto,
  VideoEntryGetDto,
  VideoQueryDto,
} from 'src/validation/video.dto';
import { IVideoService } from 'src/interfaces/video';
import { SERVICES } from 'src/util/constants';

@Controller('video')
export class VideoController {
  constructor(
    @Inject(SERVICES.VIDEO) private readonly videoService: IVideoService,
  ) {}

  @Post('/entry')
  @UsePipes(new ValidationPipe())
  async addVideoEntry(@Body() data: VideoEntryAddDto) {
    const videoEntry = await this.videoService.addVideoEntry(data);
    return videoEntry;
  }

  @Get('/entry')
  @UsePipes(new ValidationPipe())
  async getVideoEntry(@Body() data: VideoEntryGetDto) {
    const videoEntry = await this.videoService.getVideoEntry(data);
    return videoEntry;
  }

  @Delete('/entry')
  @UsePipes(new ValidationPipe())
  async deleteVideoEntry(@Body() data: VideoEntryGetDto) {
    const videoEntry = await this.videoService.deleteVideoEntry(data);
    return videoEntry;
  }

  @Get('/entries')
  @UsePipes(new ValidationPipe({ transform: true }))
  async getVideoEntries(@Query() query: VideoQueryDto) {
    const videoEntries = await this.videoService.getVideoEntries(query);
    return videoEntries;
  }

  @Post('/download')
  downloadVideoEntries(
    @Body(new ParseArrayPipe({ items: VideoEntryGetDto }))
    data: VideoEntryGetDto[],
  ) {
    this.videoService.downloadVideoEntries(data);
  }
}
