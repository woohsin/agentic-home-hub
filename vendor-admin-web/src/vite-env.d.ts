/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * BFF 入口位址（ngrok 通道或 EC2 直連）。
   * 於專案根目錄的 .env 設定；未設定時 api.ts 會使用內建預設值。
   */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
