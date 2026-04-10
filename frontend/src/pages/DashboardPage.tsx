import { useEffect, useState } from 'react'

interface HealthStatus {
  status: string
  db: string
}

/**
 * Página principal / dashboard.
 * Muestra el estado del sistema (health check).
 * Más adelante aquí irán métricas y resúmenes.
 */
export default function DashboardPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/v1/health')
      .then((res) => res.json())
      .then(setHealth)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h2>

      {/* Health check card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-sm">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
          System Status
        </h3>

        <HealthPanel health={health} error={error} />
      </div>
    </div>
  )
}

function HealthPanel({ health, error }: Readonly<{ health: HealthStatus | null; error: string | null }>) {
  if (error) {
    return (
      <div className="bg-red-50 text-red-700 rounded-lg p-4">
        API error: {error}
      </div>
    )
  }

  if (!health) {
    return <p className="text-gray-400">Connecting...</p>
  }

  return (
    <div className="space-y-3">
      <StatusRow label="API" value={health.status} ok={health.status === 'ok'} />
      <StatusRow label="Database" value={health.db} ok={health.db === 'connected'} />
    </div>
  )
}

function StatusRow({ label, value, ok }: Readonly<{ label: string; value: string; ok: boolean }>) {
  return (
    <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
      <span className="text-gray-600">{label}</span>
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-medium ${
          ok ? 'text-green-700' : 'text-red-700'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${ok ? 'bg-green-500' : 'bg-red-500'}`} />
        {value}
      </span>
    </div>
  )
}
