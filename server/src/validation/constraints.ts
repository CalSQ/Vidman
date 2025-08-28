import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { supportedPlatforms } from '../services/ytdlp/transformers';

@ValidatorConstraint({ name: 'IsSupportedVideoUrl', async: false })
export class IsSupportedVideoUrl implements ValidatorConstraintInterface {
  validate(url: string) {
    try {
      const platform = new URL(url).hostname.replace('www.', '');
      return supportedPlatforms.some((d) => platform.endsWith(d));
    } catch {
      return false;
    }
  }

  defaultMessage(args: ValidationArguments) {
    return `URL must be from a supported domain: ${supportedPlatforms.join(', ')}`;
  }
}

@ValidatorConstraint({ name: 'IsSupportedVideoPlatform', async: false })
export class IsSupportedVideoPlatform implements ValidatorConstraintInterface {
  validate(platform: string) {
    if (!platform) return false;
    return supportedPlatforms.includes(platform.replace(/^www\./, ''));
  }

  defaultMessage() {
    return `Must be a supported platform: ${supportedPlatforms.join(', ')}`;
  }
}
