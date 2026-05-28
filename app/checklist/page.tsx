import Link from 'next/link'

const ITEMS = [
  { id: 1, label: 'Sketch wireframes', done: true },
  { id: 2, label: 'Define color palette', done: true },
  { id: 3, label: 'Build prototype', done: false },
  { id: 4, label: 'User testing', done: false },
]

export default function ChecklistPage() {
  return (
    <div id="main-content" role="main" className="min-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-3xl font-bold tracking-tight">Checklist</h1>
        <ul className="flex flex-col gap-3">
          {ITEMS.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <span
                className={`inline-flex items-center justify-center w-5 h-5 border text-xs ${item.done ? 'bg-foreground text-background border-foreground' : 'border-foreground/20'}`}
              >
                {item.done ? '✓' : ''}
              </span>
              <span className={`font-mono text-sm ${item.done ? 'line-through opacity-50' : ''}`}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-8 py-3 border border-foreground/20 hover:border-foreground/40 motion-safe:transition-colors font-mono text-sm uppercase tracking-wider"
        >
          Back
        </Link>
      </div>
    </div>
  )
}
