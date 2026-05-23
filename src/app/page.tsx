export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Simple Frontend Template
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          A clean, minimal Next.js starter for marketing sites, dashboards,
          and projects without backend complexity.
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/docs"
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Get Started
          </a>
          <a
            href="https://github.com/benihkode/launchkit"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
