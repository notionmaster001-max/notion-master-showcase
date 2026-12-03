import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/reduce-claude-code-cursor-token-costs`;

export const metadata: Metadata = {
  title: 'Cut Claude Code & Cursor API Token Costs by 50–80%',
  description:
    'Spot uncached 80K+ prompt bloat loops, down-route overkill flagship calls, and calculate exact monthly Claude Code and Cursor savings offline.',
  keywords: [
    'reduce claude code token cost',
    'cursor token usage calculator',
    'claude prompt caching savings',
    'audit llm token spend offline',
    'tokenaudit cli',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Cut Claude Code & Cursor API Token Costs by 50–80%',
    description:
      'Audit Claude Code JSONL and Cursor CSV logs in 2 seconds with 100% offline privacy and interactive ROI calculation.',
    url: PAGE_URL,
    siteName: 'Notion Master Studio',
    type: 'article',
    images: [{ url: `${BASE}/products/27-tokenaudit-kit.jpg`, width: 2048, height: 2048 }],
  },
};

export default function ReduceTokenCostsGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How to Audit & Cut Claude Code and Cursor API Token Bills by 50–80%',
    url: PAGE_URL,
    description:
      'Practical FinOps workflow for software engineers using Claude Code, Cursor, OpenAI, and DeepSeek to detect uncached context loops and enforce CI budget gates.',
    author: { '@type': 'Organization', name: 'Notion Master Studio' },
    publisher: {
      '@type': 'Organization',
      name: 'Notion Master Studio',
      logo: { '@type': 'ImageObject', url: `${BASE}/apple-touch-icon.png` },
    },
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav className="mb-6 flex items-center gap-2 font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 transition">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-slate-900 transition">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate">Cut Claude &amp; Cursor Token Costs</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-mono text-xs text-emerald-700 font-semibold mb-3">
            <span>AI FinOps · Claude Code · Cursor · 100% Offline</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            How to Audit &amp; Cut Claude Code &amp; Cursor Token Bills by 50–80%
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Most $10–$20/day AI coding overages come from two invisible bugs: uncached 80K+ conversation loops and running flagship reasoning models on boilerplate edits.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. The 3 Highest-Impact Fixes for AI Coding Spend
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li><strong>Break 80K+ Uncached Context Loops:</strong> Reset or compact long threads when <code>cache_read_input_tokens</code> drops below 60% of total input tokens.</li>
              <li><strong>Down-Route Routine Tasks:</strong> Route unit-test generation, formatting, and small refactors to fast-tier models (Sonnet / Haiku / GPT-4o-mini) instead of flagship models.</li>
              <li><strong>Add a GitHub Actions CI Budget Gate:</strong> Block PRs that spike automated LLM test/eval costs past a hard USD threshold.</li>
            </ul>
          </section>

          <section className="rounded-xl border border-slate-200 bg-slate-50 p-6 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Try Our Free Interactive AI Token Cost Calculator
            </h2>
            <p className="text-sm text-slate-600">
              Estimate your exact monthly savings right in your browser—zero signup required.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/calculator"
                className="inline-flex items-center rounded-lg bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 transition"
              >
                Open Free Token Cost Calculator →
              </Link>
              <Link
                href="/product/tokenaudit-lite"
                className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 transition"
              >
                Download TokenAudit Lite CLI ($0 Free)
              </Link>
            </div>
          </section>

          <section className="mt-12 rounded-2xl border-2 border-zinc-900 bg-zinc-950 p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                  100% Offline FinOps Suite
                </span>
                <h3 className="mt-2 text-2xl font-black text-white">
                  Get TokenAudit Kit™ (Offline Dashboard + CI Gate)
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300 max-w-xl">
                  Audit local Claude Code JSONL, Cursor CSV, and OpenAI logs in 2 seconds with zero telemetry, CFO CSV exports, and GitHub Actions budget blockers.
                </p>
              </div>
              <Link
                href="/product/tokenaudit-kit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs font-bold text-zinc-950 hover:bg-zinc-200 transition whitespace-nowrap"
              >
                <span>Inspect TokenAudit Kit™ ($49) →</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
