/**
 * Home Page
 * FSD Layer: pages/home
 *
 * Dashboard landing page for the MFE Orchestrator.
 * Shows system status and registered micro-frontends.
 */
export function HomePage() {
  const remotes = [
    {
      name: "remote-auth",
      status: "online" as const,
      url: import.meta.env.VITE_REMOTE_AUTH_URL ?? "http://localhost:5001",
      description: "Authentication & authorization module",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl animate-fade-in px-8 py-14">
      {/* Hero */}
      <section className="mb-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-surface-50">
          Micro-Frontend{" "}
          <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
            Orchestrator
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-surface-400">
          A type-safe, build-time validated micro-frontend architecture powered by
          Vite Module Federation, Turborepo, and Feature-Sliced Design.
        </p>
      </section>

      {/* Remote MFE Registry */}
      <section className="mb-16">
        <h2 className="mb-8 text-xl font-semibold text-surface-200">
          Registered Remotes
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {remotes.map((remote) => (
            <article
              key={remote.name}
              className="group animate-slide-up rounded-2xl border border-surface-800 bg-surface-900/50 p-8 transition-all duration-300 hover:border-primary-700/50 hover:shadow-lg hover:shadow-primary-950/20"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-mono text-sm font-medium text-surface-200">
                  {remote.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                  {remote.status}
                </span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-surface-400">{remote.description}</p>
              <code className="block rounded-lg bg-surface-800/60 px-4 py-3 font-mono text-xs text-surface-500">
                {remote.url}
              </code>
            </article>
          ))}
        </div>
      </section>

      {/* Architecture Info */}
      <section className="rounded-2xl border border-surface-800 bg-gradient-to-br from-surface-900/80 to-surface-950 p-10 mt-2">
        <h2 className="mb-8 text-xl font-semibold text-surface-200">
          Architecture Stack
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Build Orchestrator", value: "Turborepo" },
            { label: "Module Federation", value: "Vite MF" },
            { label: "UI Architecture", value: "Feature-Sliced Design" },
            { label: "Env Safety", value: "Zod + t3-env" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-surface-800/30 px-6 py-5 text-center transition-colors duration-200 hover:bg-surface-800/50"
            >
              <div className="mb-2 text-sm text-surface-500">{item.label}</div>
              <div className="font-semibold text-primary-300">{item.value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
