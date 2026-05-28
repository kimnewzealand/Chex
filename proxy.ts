import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'Claude-Web',
  'Google-Extended',
  'CCBot',
  'PerplexityBot',
  'Anthropic-AI',
  'OAI-SearchBot',
  'Applebot-Extended',
  'Bytespider',
  'cohere-ai',
  'Amazonbot',
  'FacebookBot',
  'img2dataset',
]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/') {
    return NextResponse.next()
  }

  const userAgent = request.headers.get('user-agent') || ''
  const isAiCrawler = AI_CRAWLERS.some((crawler) =>
    userAgent.toLowerCase().includes(crawler.toLowerCase())
  )

  if (isAiCrawler) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/((?!_next|favicon|icon|$).*)',
}
