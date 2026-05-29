'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type Area =
  | 'document'
  | 'metadata'
  | 'governance'
  | 'security'
  | 'integration'
  | 'ai-llm'
  | 'reporting'
  | 'pilot'

interface Tip {
  id: number
  day: number
  area: Area
  text: string
}

const AREA_LABEL: Record<Area, string> = {
  document: 'Document Readiness',
  metadata: 'Metadata & Classification',
  governance: 'Governance',
  security: 'Security & Access',
  integration: 'Integration',
  'ai-llm': 'AI & LLMs',
  reporting: 'Reporting',
  pilot: 'Pilot',
}

const STORAGE_KEY = 'readiness-completed'
const TOTAL = 30

const TIPS: Tip[] = [
  { id: 12, day: 1, area: 'security', text: 'Review who currently has access to your compliance-related documents. Note any gaps where someone should have access but does not, or has access but should not.' },
  { id: 13, day: 2, area: 'security', text: 'Check how documents with Personal Identifiable Information (PII) are currently stored and protected.' },
  { id: 14, day: 3, area: 'security', text: 'List locations where compliance documents currently live and whether they are in one location' },
  { id: 15, day: 4, area: 'security', text: 'Write down one improvement to your current document storage setup that would strengthen security or privacy. Aim for something you could do this week.' },
  { id: 8, day: 5, area: 'governance', text: 'Identify who would need to review or edit compliance obligations. Update accesses accordingly.' },
  { id: 9, day: 6, area: 'governance', text: 'Identify a priority obligation that needs immediate attention.' },
  { id: 10, day: 7, area: 'governance', text: 'Sketch an approval chain: if a reviewer disagrees with an obligation, who decides? Write down the decision-maker and how they would be reached.' },
  { id: 11, day: 8, area: 'governance', text: 'Write a one-paragraph policy describing how compliance obligations will be reviewed, approved, and escalated in your organisation.' },
  { id: 31, day: 9, area: 'ai-llm', text: 'Ask each team member what AI tools they currently use for work (ChatGPT, Copilot, Gemini, etc.). Write down who uses what and for which tasks.' },
  { id: 32, day: 10, area: 'ai-llm', text: 'Check whether any AI tools are being used to draft, summarise, or review compliance documents. Note which documents and which tools.' },
  { id: 33, day: 11, area: 'ai-llm', text: 'List any AI features already embedded in your existing software (Microsoft Copilot, Grammarly, Notion AI, etc.). Determine if they are enabled, disabled, or unknown.' },
  { id: 34, day: 12, area: 'ai-llm', text: 'Find out if anyone is using AI to communicate with clients or regulators (emails, reports, submissions). Note the tools and the stakes involved.' },
  { id: 35, day: 13, area: 'ai-llm', text: 'Check whether any sensitive or confidential data has been entered into external AI tools. Flag any instances and assess the risk.' },
  { id: 36, day: 14, area: 'ai-llm', text: 'Ask whether any AI agents or automations are running without human oversight (scheduled tasks, chatbots, auto-responders). Document what they do and who controls them.' },
  { id: 1, day: 15, area: 'document', text: 'List every document type your organisation creates or receives that relates to compliance obligations. Include legislation, policies, contracts, and standards.' },
  { id: 2, day: 16, area: 'document', text: 'Pick one document category and map where these files live, who creates them, and in what format they are stored.' },
  { id: 3, day: 17, area: 'document', text: 'Standardise a simple naming convention for compliance documents — for example PolicyName_YYYY-MM-DD_v2.pdf — and apply it to one folder.' },
  { id: 4, day: 18, area: 'document', text: 'Create a single inventory log of all compliance-related documents with columns for name, location, owner, and format.' },
  { id: 5, day: 19, area: 'metadata', text: 'List the key metadata fields that would help you sort and filter obligations — think owner, department, regulation, risk level.' },
  { id: 6, day: 20, area: 'metadata', text: 'Draft a simple sensitivity classification set — try Public, Internal, Confidential, Restricted — and write a one-line definition for each.' },
  { id: 7, day: 21, area: 'metadata', text: 'Pick one document and assign it a sensitivity label, an owner, and a business area. See how the metadata changes how you would file and find it.' },
  { id: 16, day: 22, area: 'integration', text: 'Open your shared drive or SharePoint and review how compliance folders are currently structured. Is it easy to find what you need?' },
  { id: 17, day: 23, area: 'integration', text: 'Check whether your shared calendar supports deadline tracking. If not, note what would need to change to add a compliance deadlines calendar.' },
  { id: 18, day: 24, area: 'integration', text: 'List every tool or system your team currently uses that touches compliance work — email, shared drives, calendars, chat, meeting notes.' },
  { id: 23, day: 25, area: 'reporting', text: 'Write down three questions you would want a compliance dashboard to answer at a glance — no right answer, just what matters to you.' },
  { id: 24, day: 26, area: 'reporting', text: 'Decide who needs to see compliance reports. Name each role and what they care about most.' },
  { id: 25, day: 27, area: 'reporting', text: 'Draft a one-page report template showing obligation count, status breakdown, and upcoming deadlines. Sketch it on paper or in a doc.' },
  { id: 26, day: 28, area: 'pilot', text: 'Pick one regulation or policy that would make a good test case for a compliance tool. Choose something manageable, not the most complex one you have.' },
  { id: 27, day: 29, area: 'pilot', text: 'Define what success looks like for your pilot. Write one specific, measurable outcome you could evaluate after two weeks.' },
  { id: 28, day: 30, area: 'pilot', text: 'Identify the documents you would need for your pilot. Confirm they are accessible and ready to use.' },
]

export default function ReadinessToolPage() {
  const [completed, setCompleted] = useState<Record<number, string>>({})
  const [animating, setAnimating] = useState(false)
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)
  const [viewingDay, setViewingDay] = useState<number | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          const migrated: Record<number, string> = {}
          for (const id of parsed) {
            migrated[id as number] = ''
          }
          queueMicrotask(() => setCompleted(migrated))
        } else {
          queueMicrotask(() => setCompleted(parsed))
        }
      } catch {
        /* ignore corrupt data */
      }
    }
    queueMicrotask(() => setReady(true))
  }, [])

  useEffect(() => {
    if (ready && viewingDay === null) {
      queueMicrotask(() => setViewingDay(1))
    }
  }, [ready, viewingDay])

  function handleToggle(tip: Tip) {
    if (tip.id in completed) {
      const next = { ...completed }
      delete next[tip.id]
      setCompleted(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } else {
      setAnimating(true)
      const today = new Date().toLocaleDateString('en-AU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
      const next = { ...completed, [tip.id]: today }
      setCompleted(next)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setTimeout(() => {
        setAnimating(false)
        if (viewingDay !== null) {
          setViewingDay(Math.min(viewingDay + 1, TOTAL))
        }
      }, 800)
    }
  }

  function goToDay(day: number) {
    setViewingDay(Math.max(1, Math.min(day, TOTAL)))
  }

  function copyProgress() {
    const header = 'Day,Area,Tip,Status,Completed'
    const rows = TIPS.map(
      (t) =>
        `${t.day},${AREA_LABEL[t.area]},"${t.text}",${t.id in completed ? 'Completed' : 'Not started'},${completed[t.id] ?? ''}`
    )
    const csv = [header, ...rows].join('\n')
    navigator.clipboard.writeText(csv).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {
      /* clipboard write failed, silently ignore */
    })
  }

  const currentDay = Object.keys(completed).length + 1
  const tip = viewingDay !== null ? TIPS.find((t) => t.day === viewingDay) : null
  const allDone = currentDay > TOTAL
  const tipCompleted = tip != null && completed[tip.id] != null

  if (!ready || viewingDay === null) {
    return null
  }

  if (allDone) {
    return <AllDoneView />
  }

  if (!tip) {
    return null
  }

  return (
    <div id="main-content" role="main" className="min-h-screen flex items-center justify-center py-16 px-4 relative">
      <Link
        href="/"
        className="absolute top-4 left-4 text-foreground/40 hover:text-foreground/70 motion-safe:transition-colors"
        aria-label="Home"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9.5L12 3l9 6.5V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <path d="M9 21V12h6v9" />
        </svg>
      </Link>
      <div className="flex gap-6 sm:gap-10 items-start">
          <div className="flex flex-col items-center gap-3" role="listbox" aria-label="Day navigation">
          <div className="flex flex-col items-center gap-1.5">
            {Array.from({ length: TOTAL }, (_, i) => {
            const dayNum = i + 1
            const isViewing = dayNum === viewingDay
            const dayTip = TIPS.find((t) => t.day === dayNum)
            const isCompletedDay = dayTip != null && dayTip.id in completed
            return (
              <button
                key={i}
                type="button"
                onClick={() => goToDay(dayNum)}
                aria-label={`Day ${dayNum}`}
                className={`w-7 h-7 rounded-full text-[10px] font-mono motion-safe:transition-all motion-safe:duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 flex items-center justify-center ${
                  isViewing
                    ? 'bg-foreground text-background scale-100'
                    : isCompletedDay
                      ? 'bg-[oklch(0.62_0.17_150)] text-white'
                      : 'bg-[oklch(0.88_0_0)] text-[oklch(0.55_0_0)] hover:bg-[oklch(0.82_0_0)]'
                }`}
              >
                {dayNum}
              </button>
            )
          })}
          </div>
        </div>

        <div className="flex flex-col gap-8 min-w-0 max-w-lg">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight">Daily Tips</h1>
            <p className="mt-1 font-mono text-xs text-foreground/40">Day {viewingDay} of {TOTAL}</p>
          </div>

          <div
            key={tip.id}
            className="w-full border border-foreground/15 p-6 motion-safe:animate-[fade-in_0.35s_ease-out]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                {AREA_LABEL[tip.area]}
              </span>
              <span className="font-mono text-xs text-foreground/50">~15 min</span>
            </div>

            <p className="text-sm leading-6">{tip.text}</p>

            <div className="mt-6 relative">
              <button
                type="button"
                onClick={() => handleToggle(tip)}
                disabled={animating}
                className={`w-full py-3 border text-sm font-mono tracking-wider uppercase motion-safe:transition-colors motion-safe:duration-200 disabled:cursor-default ${
                  animating
                    ? 'border-foreground bg-foreground text-background'
                    : tipCompleted
                      ? 'border-foreground/10 text-foreground/30 hover:text-foreground/50 hover:border-foreground/20'
                      : 'border-foreground/20 hover:border-foreground/40 hover:bg-foreground/[0.02]'
                }`}
              >
                {animating ? '✓ Done' : tipCompleted ? '✓ Completed' : 'Mark complete'}
              </button>

              {animating && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="motion-safe:animate-[celebrate-pop_0.6s_ease-out]" />
                  <span className="absolute w-12 h-12 rounded-full border-2 border-[oklch(0.75_0.12_80)]/30 motion-safe:animate-[ring-expand_0.5s_ease-out_forwards]" />
                  <span className="absolute w-20 h-20 rounded-full border border-[oklch(0.72_0.14_50)]/20 motion-safe:animate-[ring-expand_0.7s_ease-out_0.1s_forwards]" />
                  {[...Array(12)].map((_, i) => (
                    <span
                      key={`circle-${i}`}
                      className={`absolute w-1 h-1 rounded-full ${
                        i % 3 === 0
                          ? 'bg-[oklch(0.75_0.12_80)]'
                          : i % 3 === 1
                            ? 'bg-[oklch(0.7_0.1_30)]'
                            : 'bg-[oklch(0.75_0.08_190)]'
                      }`}
                      style={{
                        animation: `sparkle-fade 0.6s ease-out ${i * 0.04}s forwards`,
                        transform: `rotate(${i * 30}deg) translateX(32px)`,
                        transformOrigin: 'center',
                      }}
                    />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <span
                      key={`diamond-${i}`}
                      className={`absolute w-2 h-2 ${
                        i % 3 === 0
                          ? 'bg-[oklch(0.72_0.14_50)]'
                          : i % 3 === 1
                            ? 'bg-[oklch(0.7_0.1_180)]'
                            : 'bg-[oklch(0.78_0.1_90)]'
                      }`}
                      style={{
                        animation: `sparkle-spin 0.8s ease-out ${i * 0.05 + 0.1}s forwards`,
                        transform: `rotate(${i * 45 + 15}deg) translateX(42px) rotate(45deg)`,
                        transformOrigin: 'center',
                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 max-w-xs mx-auto w-full">
            <button
              type="button"
              onClick={() => goToDay(viewingDay - 1)}
              disabled={viewingDay <= 1}
              className="font-mono text-xs text-foreground/40 hover:text-foreground/70 motion-safe:transition-colors tracking-wider uppercase disabled:opacity-20 disabled:cursor-default"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => goToDay(1)}
              disabled={viewingDay <= 1}
              className="font-mono text-xs text-foreground/30 hover:text-foreground/60 motion-safe:transition-colors tracking-wider uppercase disabled:opacity-15 disabled:cursor-default"
            >
              1
            </button>
            <span className="font-mono text-xs text-foreground/40">{viewingDay} / {TOTAL}</span>
            <button
              type="button"
              onClick={() => goToDay(viewingDay + 1)}
              disabled={viewingDay >= TOTAL}
              className="font-mono text-xs text-foreground/40 hover:text-foreground/70 motion-safe:transition-colors tracking-wider uppercase disabled:opacity-20 disabled:cursor-default"
            >
              Next →
            </button>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all progress? This cannot be undone.')) {
                  localStorage.removeItem(STORAGE_KEY)
                  window.location.reload()
                }
              }}
              className="px-4 py-2.5 border border-foreground/10 hover:border-foreground/20 font-mono text-xs tracking-wider uppercase motion-safe:transition-colors motion-safe:duration-200 text-foreground/30 hover:text-foreground/50"
            >
              Reset progress
            </button>
            <button
              type="button"
              onClick={copyProgress}
              className="px-4 py-2.5 border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/[0.02] font-mono text-xs tracking-wider uppercase motion-safe:transition-colors motion-safe:duration-200 text-foreground/40"
            >
              {copied ? 'Copied' : 'Copy progress to clipboard'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function AllDoneView() {
  return (
    <div id="main-content" role="main" className="min-h-screen flex flex-col items-center justify-center py-16 px-4">
      <div className="w-full max-w-lg flex flex-col items-center gap-6 text-center">
        <div className="text-4xl motion-safe:animate-[all-done-pop_1s_ease-out_forwards] motion-safe:opacity-0">
          ✓
        </div>
        <h1 className="text-2xl font-bold tracking-tight">All done</h1>
        <p className="text-sm text-foreground/50 leading-6 max-w-sm">
          You have completed all {TOTAL} readiness tips. Your organisation is better prepared for whatever compliance
          approach you choose next.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center justify-center px-8 py-3 border border-foreground/20 hover:border-foreground/40 motion-safe:transition-colors font-mono text-sm uppercase tracking-wider"
        >
          Back to home
        </Link>
      </div>
    </div>
  )
}
