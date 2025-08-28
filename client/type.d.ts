declare module "*.webp" {
  const src: string
  export default src
}

interface ImportMetaEnv {
  readonly VITE_API_KEY: string
  // add other env vars here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
