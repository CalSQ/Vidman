declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: number;
      FRONTEND_HOST: string;
    }
  }
}
