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
            <a
              href={screenshot}
              download="screenshot.png"
              className="mt-4 inline-block px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg"
            >
              Descargar
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
