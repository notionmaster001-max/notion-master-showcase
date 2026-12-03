import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/n8n-client-onboarding-google-drive-doc-chaser`;

export const metadata: Metadata = {
  title: 'n8n Client Onboarding & Google Drive Doc Chaser Guide',
  description:
    'Automate Google Drive folder creation on client signup, send onboarding document checklists, and draft polite Gmail reminders only for missing files in n8n.',
  keywords: [
    'n8n client onboarding workflow',
    'n8n google drive create folder',
    'missing document reminder automation',
    'accounting client onboarding n8n',
    'google sheets required_docs diff',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'n8n Client Onboarding & Google Drive Doc Chaser Guide',
    description:
      'Auto-create Google Drive client folders, log onboarding checklists, and draft smart Gmail follow-ups for still-missing PDFs.',
    url: PAGE_URL,
    siteName: 'Notion Master Studio',
    type: 'article',
    images: [{ url: `${BASE}/products/30-docchase-ai.jpg`, width: 1024, height: 1024 }],
  },
};

export default function ClientOnboardingDocChaserGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How to Automate Client Onboarding & Missing Doc Reminders in Google Drive + n8n',
    url: PAGE_URL,
    description:
      'Step-by-step n8n architecture for accounting firms, law practices, and agencies: Drive v3 provisioning, required vs received diffing, and 48h cooldown Gmail drafts.',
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
          <span className="text-slate-900 font-semibold truncate">Client Onboarding &amp; Doc Chaser</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-cyan-50 border border-cyan-200 px-2.5 py-1 font-mono text-xs text-cyan-700 font-semibold mb-3">
            <span>n8n v1.60+ · Google Drive v3 · Gmail Drafts</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            How to Automate Client Onboarding &amp; Missing Doc Chasing in n8n
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Built for accountants, law firms, mortgage brokers, and agencies: provision Google Drive folders instantly and nudge clients only for the files they haven&apos;t uploaded yet.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. Case-Insensitive Document Diffing Prevents Embarrassing Follow-Ups
            </h2>
            <p>
              Nothing frustrates a high-ticket client more than receiving an automated email asking for a tax return or signed W-9 they already sent yesterday. In n8n, store <code>required_docs</code> and <code>received_docs</code> as comma-separated columns in Google Sheets and compute the exact difference before drafting any reminder:
            </p>
            <div className="rounded-xl bg-slate-900 p-5 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre>{`const parseList = (str) => (str || '').split(',').map(s => s.trim()).filter(Boolean);
const receivedSet = new Set(parseList(row.received_docs).map(d => d.toLowerCase()));
const missing = parseList(row.required_docs).filter(doc => !receivedSet.has(doc.toLowerCase()));

// Guardrails: 48h cooldown + max 3 reminders
const hoursSinceLast = (Date.now() - new Date(row.last_reminded_at || 0)) / 3600000;
if (missing.length > 0 && Number(row.reminder_count || 0) < 3 && hoursSinceLast >= 48) {
  // Create polite Gmail Draft listing ONLY 'missing' items
}`}</pre>
            </div>
          </section>

          <section className="mt-12 rounded-2xl border-2 border-zinc-900 bg-zinc-950 p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="rounded bg-cyan-500/20 border border-cyan-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300">
                  2-Workflow Onboarding Kit
                </span>
                <h3 className="mt-2 text-2xl font-black text-white">
                  Download DocChase AI™ (n8n + Google Drive Kit)
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300 max-w-xl">
                  Includes Drive folder provisioner, daily missing-doc diff chaser, 12-column Sheet CSV, and sample webhook payloads.
                </p>
              </div>
              <Link
                href="/product/docchase-ai-n8n"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs font-bold text-zinc-950 hover:bg-zinc-200 transition whitespace-nowrap"
              >
                <span>Inspect DocChase AI™ ($29) →</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
