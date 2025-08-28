import { YTDlpInfo } from 'src/interfaces/ytdlp';

type Transformer = (info: YTDlpInfo) => Promise<YTDlpInfo>;

export const platformTransformers: Record<string, Transformer> = {};

export const supportedPlatforms = [
  ...Object.keys(platformTransformers),
  'youtube.com',
  'tiktok.com',
  'dailymotion.com',
];
