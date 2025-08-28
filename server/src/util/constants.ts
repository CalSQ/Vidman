export enum SERVICES {
  VIDEO = 'VIDEO_SERVICE',
  YTDLP = 'YTDLP_SERVICE',
}

export enum VideoStatus {
  QUEUED = 'queued',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum PrismaErrorCodes {
  UNIQUE_CONSTRAINT_VIOLATION = 'P2002',
  NOT_FOUND = 'P2025',
}
