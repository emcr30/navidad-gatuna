import { useEffect } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'

/** Avisito suave cuando descubre algo (no es una ventana emergente). */
export default function Toast() {
  const { toast, clearToast } = useProgress()
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(clearToast, 2800)
    return () => clearTimeout(t)
  }, [toast, clearToast])

  return (
    <div className="toast-wrap" aria-live="polite">
      {toast && (
        <div key={toast.at} className="toast">
          {toast.message}
        </div>
      )}
    </div>
  )
}
