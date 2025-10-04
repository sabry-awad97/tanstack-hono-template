import { createFileRoute } from "@tanstack/react-router";
import { useHealth } from "../hooks/useHealth";
import logo from "../logo.svg";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const { data: healthData, isLoading, isError, refetch } = useHealth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              className="h-10 w-10 animate-[spin_20s_linear_infinite]"
              alt="logo"
            />
            <h1 className="text-2xl font-bold text-white">
              Hono + TanStack Query
            </h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            Welcome to Your Modular API
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A clean architecture implementation with Hono framework and TanStack
            Query, following SOLID principles and Domain-Driven Design.
          </p>
        </div>

        {/* Server Status Card */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                🏥 Server Health Status
              </h3>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
              >
                🔄 Refresh
              </button>
            </div>

            {isLoading && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-white"></div>
                <p className="text-gray-300 mt-4">Checking server status...</p>
              </div>
            )}

            {isError && (
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-6 text-center">
                <p className="text-red-200 text-lg">
                  ❌ Unable to connect to server
                </p>
                <p className="text-red-300 text-sm mt-2">
                  Please ensure the server is running
                </p>
              </div>
            )}

            {!isLoading && !isError && healthData && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-500/20 border border-green-500 rounded-lg">
                  <span className="text-gray-200">Status</span>
                  <span className="text-green-300 font-semibold text-lg flex items-center gap-2">
                    ✅ {healthData.status.toUpperCase()}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                  <span className="text-gray-200">Timestamp</span>
                  <span className="text-white font-mono text-sm">
                    {new Date(healthData.timestamp).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
                  <span className="text-gray-200">Uptime</span>
                  <span className="text-white font-semibold">
                    {Math.floor(healthData.uptime / 60)} minutes
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Architecture Features */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            🏗️ Architecture Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="text-lg font-semibold text-blue-300 mb-2">
                Clean Architecture
              </h4>
              <p className="text-sm text-gray-300">
                Separation of concerns with domain, application, infrastructure,
                and interface layers
              </p>
            </div>

            <div className="bg-white/5 rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">🔧</div>
              <h4 className="text-lg font-semibold text-green-300 mb-2">
                Dependency Injection
              </h4>
              <p className="text-sm text-gray-300">
                Loose coupling through interfaces and container-based DI
              </p>
            </div>

            <div className="bg-white/5 rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">📦</div>
              <h4 className="text-lg font-semibold text-purple-300 mb-2">
                Modular Design
              </h4>
              <p className="text-sm text-gray-300">
                Scalable structure ready for new features and easy testing
              </p>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            💻 Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 rounded-lg p-4 text-center">
              <p className="text-white font-semibold">Hono</p>
              <p className="text-gray-400 text-sm">Backend Framework</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 text-center">
              <p className="text-white font-semibold">TanStack Query</p>
              <p className="text-gray-400 text-sm">State Management</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 text-center">
              <p className="text-white font-semibold">TypeScript</p>
              <p className="text-gray-400 text-sm">Type Safety</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4 text-center">
              <p className="text-white font-semibold">Bun</p>
              <p className="text-gray-400 text-sm">Runtime</p>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="mt-12 text-center space-x-6">
          <a
            className="text-blue-400 hover:text-blue-300 hover:underline text-lg"
            href="https://hono.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            🔥 Hono Docs
          </a>
          <a
            className="text-blue-400 hover:text-blue-300 hover:underline text-lg"
            href="https://tanstack.com/query/latest"
            target="_blank"
            rel="noopener noreferrer"
          >
            📚 TanStack Query Docs
          </a>
        </div>
      </div>
    </div>
  );
}
