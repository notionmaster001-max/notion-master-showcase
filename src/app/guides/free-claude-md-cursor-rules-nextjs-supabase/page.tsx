import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/free-claude-md-cursor-rules-nextjs-supabase`;

export const metadata: Metadata = {
  title: 'Free Cursor Rules & CLAUDE.md Blueprints (Next.js 16)',
  description:
    'Download 50+ free Cursor rules (.mdc) and 20 CLAUDE.md system blueprints for Next.js 16, React 19, Supabase RLS, Tailwind CSS, and AI coding security.',
  keywords: [
    'free cursor rules nextjs 16',
    'claude.md blueprints free',
    'cursorrules supabase rls',
    'ai coding security rules',
    'cursor mdc rules template',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Free Cursor Rules & CLAUDE.md Blueprints (Next.js 16)',
    description:
      'Stop AI assistants from writing outdated Next.js patterns or leaking Supabase keys. Grab 50+ Cursor rules and 20 CLAUDE.md templates free ($0).',
    url: PAGE_URL,
    siteName: 'Notion Master Studio',
    type: 'article',
    images: [{ url: `${BASE}/products/19-cursorforge-pro.jpg`, width: 2048, height: 2048 }],
  },
};

export default function FreeCursorClaudeRulesGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: '50+ Free Cursor Rules & CLAUDE.md Blueprints for Next.js 16 and Supabase',
    url: PAGE_URL,
    description:
      'Production .cursor/rules/*.mdc and CLAUDE.md guardrails enforcing Next.js 16 async cookies/params, Supabase RLS, and pre-commit secret scanning.',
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
          <span className="text-slate-900 font-semibold truncate">Free Cursor Rules &amp; CLAUDE.md</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-zinc-100 border border-zinc-200 px-2.5 py-1 font-mono text-xs text-zinc-800 font-semibold mb-3">
            <span>$0 Free Developer Packs · Next.js 16 · Supabase RLS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Free Cursor Rules &amp; CLAUDE.md Blueprints for Next.js 16 &amp; Supabase
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Stop Cursor and Claude Code from generating Next.js 13 legacy code, forgetting <code>await cookies()</code>, or exposing service-role keys.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. Example Production <code>.cursor/rules/nextjs-16-auth.mdc</code>
            </h2>
            <div className="rounded-xl bg-slate-900 p-5 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre>{`---
description: Enforce Next.js 16 async Request APIs and Supabase server auth
globs: src/app/**/*.ts, src/app/**/*.tsx
---
- Always await params, searchParams, and cookies() in Next.js 16.
- Never trust proxy.ts alone; verify auth.getUser() inside every Route Handler and Server Action.
- Never expose SUPABASE_SERVICE_ROLE_KEY in client components or NEXT_PUBLIC_* vars.`}</pre>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/product/cursorforge-pro-rules"
              className="rounded-xl border border-slate-200 p-5 hover:border-slate-400 transition bg-slate-50/70"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-700">$0 Free Download</span>
              <h3 className="mt-1 font-bold text-slate-900">CursorForge Pro™ (50+ Rules) →</h3>
              <p className="mt-1 text-xs text-slate-600">Next.js, Supabase RLS, Tailwind v4 &amp; TypeScript strict rules.</p>
            </Link>
            <Link
              href="/product/claude-md-master-kit"
              className="rounded-xl border border-slate-200 p-5 hover:border-slate-400 transition bg-slate-50/70"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-700">$0 Free Download</span>
              <h3 className="mt-1 font-bold text-slate-900">CLAUDE.md Master Kit™ (20 Files) →</h3>
              <p className="mt-1 text-xs text-slate-600">Production CLAUDE.md architecture templates for SaaS, APIs, and CLIs.</p>
            </Link>
          </section>

          <section className="mt-12 rounded-2xl border-2 border-zinc-900 bg-zinc-950 p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                  Full AppSec Suite
                </span>
                <h3 className="mt-2 text-2xl font-black text-white">
                  Need Automated Secret Scanning? Try SecurityForge AI™
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300 max-w-xl">
                  17 defensive Cursor rules, Claude Code security harness, and zero-dependency Git pre-commit secret scanner.
                </p>
              </div>
              <Link
                href="/product/securityforge-ai"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs font-bold text-zinc-950 hover:bg-zinc-200 transition whitespace-nowrap"
              >
                <span>Inspect SecurityForge AI™ ($47) →</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
