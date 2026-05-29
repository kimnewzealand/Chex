import Link from 'next/link'

export default function HomePage() {
  return (
    <div id="main-content" role="main" className="min-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Chex</h1>
          <p className="text-sm text-foreground/50">
            One daily tip to prepare for AI-driven compliance.
          </p>
        </div>
        <Link
          href="/checklist"
          className="inline-flex items-center justify-center px-8 py-3 border border-foreground/20 hover:border-foreground/40 motion-safe:transition-colors font-mono text-sm uppercase tracking-wider"
        >
          Go to daily tips
        </Link>
      </div>
    </div>
  )
}
