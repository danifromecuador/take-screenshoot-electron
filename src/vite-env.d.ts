/// <reference types="vite/client" />

declare global {
  interface Window {
    electronAPI: {
      captureScreenshot: () => Promise<Buffer>
    }
  }
}
