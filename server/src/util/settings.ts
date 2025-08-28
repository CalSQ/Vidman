export type Settings = {
  rootDirectory: string;
  colorTheme: string;
  maxConcurrentDownloads: number;
  useDefaultVideoPlayer: boolean;
};

export const settings = {
  rootDirectory: '~/Videos',
  colorTheme: 'dark',
  maxConcurrentDownloads: 6,
  useDefaultVideoPlayer: true,
} satisfies Settings;
