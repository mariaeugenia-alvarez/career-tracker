import { useEffect, useState } from 'react'

interface HealthStatus {
  status: string
  db: string
}

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/v1/health')
      .then((res) => res.json())
      .then(setHealth)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Career Tracker
        </h1>
        <p className="text-gray-500 mb-8">Job application tracker</p>

        {error ? (
          <div className="bg-red-50 text-red-700 rounded-lg p-4">
            API error: {error}
          </div>
        ) : health ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <span className="text-gray-600">API</span>
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                  health.status === 'ok'
                    ? 'text-green-700'
                    : 'text-yellow-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    health.status === 'ok' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}
                />
                {health.status}
              </span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <span className="text-gray-600">Database</span>
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-medium ${
                  health.db === 'connected'
                    ? 'text-green-700'
                    : 'text-red-700'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    health.db === 'connected' ? 'bg-green-500' : 'bg-red-500'
                  }`}
                />
                {health.db}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-gray-400">Connecting...</p>
        )}
      </div>
    </div>
  )
}

export default App
