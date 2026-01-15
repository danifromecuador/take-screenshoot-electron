// Preload script - placeholder por ahora
// Aquí irá la configuración de IPC más adelante
import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  captureScreenshot: () => ipcRenderer.invoke('capture-screenshot'),
})
