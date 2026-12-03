import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/n8n-ai-lead-scoring-gmail-autodrafter`;

export const metadata: Metadata = {
  title: 'n8n AI Lead Scoring & Gmail Auto-Drafter Guide',
  description:
    'Build an n8n workflow that filters contact-form spam, scores leads 1-100 with AI, logs to Google Sheets, and saves threaded Gmail Drafts instead of auto-sending.',
  keywords: [
    'n8n gmail auto drafter',
    'n8n ai lead qualification',
    'contact form spam filter n8n',
    'openai lead scoring google sheets',
    'gmail draft reply n8n threadId',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'n8n AI Lead Scoring & Gmail Auto-Drafter Guide',
    description:
      'Score inbound leads 1-100 and save human-approved Gmail Drafts preserving threadId — zero risky unreviewed AI auto-sends.',
    url: PAGE_URL,
    siteName: 'Notion Master Studio',
    type: 'article',
    images: [{ url: `${BASE}/products/28-leadtriage-ai.jpg`, width: 1024, height: 1024 }],
  },
};

export default function LeadScoringGmailDraftGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How to Score Inbound Leads & Auto-Draft Gmail Replies in n8n + OpenAI',
    url: PAGE_URL,
    description:
      'Architecture for webhook and Gmail inbox lead qualification with disposable-email filtering, 1-100 scoring, Google Sheets deduplication, and Gmail Draft creation.',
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
          <span className="text-slate-900 font-semibold truncate">n8n AI Lead Scoring &amp; Gmail Drafts</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-mono text-xs text-emerald-700 font-semibold mb-3">
            <span>n8n v1.60+ · OpenAI / Claude · Gmail Drafts API</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            How to Score Inbound Leads &amp; Auto-Draft Gmail Replies in n8n
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Why saving AI replies in <code>[Gmail]/Drafts</code> beats blind auto-responders, and how to filter spam before spending a single LLM token.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. The Auto-Reply Mistake (And the Human-in-the-Loop Fix)
            </h2>
            <p>
              Automatically firing raw ChatGPT emails directly to prospects risks hallucinations, wrong pricing quotes, and replying to Out-of-Office loops. Saving the generated reply directly inside <strong>Gmail Drafts</strong> (with <code>threadId</code> attached) gives you speed <em>without</em> brand risk—a founder reviews and clicks Send in 5 seconds.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              2. Pre-AI Spam Gate + 1–100 Lead Classification
            </h2>
            <div className="rounded-xl bg-slate-900 p-5 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre>{`// Deterministic Spam Gate BEFORE calling OpenAI/Claude
const blockedDomains = ['mailinator.com', 'tempmail.com', 'guerrillamail.com'];
const isNoReply = /^(noreply|no-reply|mailer-daemon|notifications)@/i.test(email);
const isSeoSpam = /(guest post|backlink|casino|crypto promo)/i.test(message);

if (blockedDomains.includes(domain) || isNoReply || isSeoSpam) {
  return []; // Stop execution at zero token cost
}`}</pre>
            </div>
            <p>
              For clean leads, prompt your Chat Model to output strict JSON: <code>score</code> (1–100), <code>tier</code> (<code>HOT</code> / <code>WARM</code> / <code>COLD</code>), <code>service_fit</code>, and a plain-text personalized reply draft. Upsert into Google Sheets on <code>email</code> so duplicate submissions never clutter your CRM.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border-2 border-zinc-900 bg-zinc-950 p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                  Ready-to-Import Kit
                </span>
                <h3 className="mt-2 text-2xl font-black text-white">
                  Get LeadTriage AI™ (Webhook + Gmail Inbox Kit)
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300 max-w-xl">
                  Includes both production n8n workflows, 14-column Leads Sheet CSV, HOT/WARM/SPAM test payloads, and instant HOT lead email alerts.
                </p>
              </div>
              <Link
                href="/product/leadtriage-ai-n8n"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs font-bold text-zinc-950 hover:bg-zinc-200 transition whitespace-nowrap"
              >
                <span>Inspect LeadTriage AI™ ($29) →</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
