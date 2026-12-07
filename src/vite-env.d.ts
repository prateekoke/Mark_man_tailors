/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ATELIER_WEBHOOK_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
