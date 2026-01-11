/// <reference types="@cloudflare/workers-types" />

interface CloudflareEnv {
  DB: D1Database;
  ASSETS: Fetcher;
}

declare module '@opennextjs/cloudflare' {
  interface Env extends CloudflareEnv {}
}
