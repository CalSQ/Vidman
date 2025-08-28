import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Validate,
} from 'class-validator';
import { VideoStatus } from 'src/util/constants';
import {
  IsSupportedVideoPlatform,
  IsSupportedVideoUrl,
} from 'src/validation/constraints';

export class VideoEntryAddDto {
  @IsUrl({}, { message: 'Must be a valid URL' })
  @IsNotEmpty({ message: 'Video URL is required' })
  @Validate(IsSupportedVideoUrl)
  videoUrl: string;
}

export class VideoEntryGetDto {
  @IsNotEmpty({ message: 'Video ID is required' })
  videoId: string;

  @IsNotEmpty({ message: 'Platform is required' })
  @Validate(IsSupportedVideoPlatform)
  platform: string;
}

export class VideoQueryDto {
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.split(',').map((s) => s.trim())
      : Array.isArray(value)
        ? value.map((s) => String(s).trim())
        : [],
  )
  @IsEnum(VideoStatus, { each: true })
  status?: VideoStatus[];

  @IsOptional()
  @IsString()
  @Validate(IsSupportedVideoPlatform)
  platform?: string;

  @IsOptional()
  @IsString()
  uploader?: string;
}
