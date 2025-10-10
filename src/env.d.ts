/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module '@/types' {
  export * from './types/index';
}

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}