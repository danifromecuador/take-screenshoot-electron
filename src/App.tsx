import { useState } from 'react'
import './index.css'

export default function App() {
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleCapture = async () => {
    setLoading(true)
    try {
      const buffer = await window.electronAPI.captureScreenshot()
      const blob = new Blob([buffer], { type: 'image/png' })
      const url = URL.createObjectURL(blob)
      setScreenshot(url)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!screenshot) return
    try {
      const img = await fetch(screenshot).then(r => r.blob())
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': img })
      ])
      alert('Captura copiada al portapapeles')
    } catch (error) {
      console.error('Error copiando:', error)
    }
  }

  const handleClear = () => {
    setScreenshot(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Screenshot Electron</h1>
        
        <button
          onClick={handleCapture}
          disabled={loading}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white rounded-lg font-semibold transition"
        >
          {loading ? 'Capturando...' : 'Capturar Pantalla'}
        </button>

        {screenshot && (
          <div className="mt-8">
            <img src={screenshot} alt="Screenshot" className="border-2 border-slate-600 rounded-lg max-w-full" />
            
            <div className="mt-4 flex gap-3">
              <a
                href={screenshot}
                download={`screenshot-${Date.now()}.png`}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition"
              >
                Descargar
              </a>
              
              <button
                onClick={handleCopy}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
              >
                Copiar
              </button>
              
              <button
                onClick={handleClear}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
              >
                Limpiar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
