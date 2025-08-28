export interface IYTDlpService {
  getVideoInfo(url: string): Promise<YTDlpInfo>;
  getSupportedPlatforms(): string[];
  downloadVideo(url: string): unknown;
}

export interface YTDlpInfo {
  title?: string;
  webpage_url?: string;
  id?: string;

  uploader?: string;
  uploader_url?: string;
  uploader_id?: string;

  webpage_url_domain?: string;
  thumbnail?: string;
}
