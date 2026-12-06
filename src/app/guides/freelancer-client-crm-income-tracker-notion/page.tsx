import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/freelancer-client-crm-income-tracker-notion`;

export const metadata: Metadata = {
  title: 'Freelancer Client CRM & 25% Tax Vault in Notion | NotionMaster Studio',
  description:
    'Complete walkthrough of our 6-database Freelancer Client CRM & Income Tracker Notion template: Client Portal Hub, Visual Progress Bars, Itemized Invoices, and Auto 25% Tax Reserve.',
  keywords: [
    'freelancer client crm notion template',
    'notion invoice tracker 25% tax vault',
    'notion client portal template',
    'notionmaster freelancer crm',
    'freelance income tracker notion',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Freelancer Client CRM & 25% Tax Vault in Notion | NotionMaster Studio',
    description:
      'Manage client lifecycles from inbound lead to SOW signature, sprint hours, itemized invoices, and auto 25% tax set-aside inside Notion.',
    url: PAGE_URL,
    siteName: 'NotionMaster Studio',
    type: 'article',
    images: [{ url: `${BASE}/covers/freelancer-crm/notion-hero-cover.jpg`, width: 1200, height: 675 }],
  },
};

export default function FreelancerCrmNotionGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How to Run Your Freelance Business on a 6-Database Notion CRM & 25% Tax Vault',
    url: PAGE_URL,
    description:
      'Architecture guide for NotionMaster Studio Freelancer Client CRM & Income Tracker covering 2-way relations, Rollups, Formula 2.0 progress bars, and automated tax reserves.',
    author: { '@type': 'Organization', name: 'NotionMaster Studio' },
    publisher: {
      '@type': 'Organization',
      name: 'NotionMaster Studio',
      logo: { '@type': 'ImageObject', url: `${BASE}/apple-touch-icon.png` },
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How are the 6 Notion databases connected?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Clients link directly to Projects, Billable Tasks, Invoices, and Income payouts via 2-way Relations and Rollups, keeping Total Invoiced, Open Balance, and Logged Hours automatically synchronized.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does the Freelancer CRM include a shareable Client Portal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. A 5-section Client Portal Template (Scope Boundaries, Milestone Sign-Offs, Figma/Staging Deliverables Vault, Feedback Checklist, and Billing Schedule) is included ready to duplicate per client.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdArticle) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <Header />

      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav className="mb-6 flex items-center gap-2 font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-900 transition">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-slate-900 transition">Guides</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate">Freelancer CRM Notion OS</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-blue-50 border border-blue-200 px-2.5 py-1 font-mono text-xs text-blue-700 font-semibold mb-3">
            <span>NotionMaster Studio · Formula 2.0 · 6 Relational Databases</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            How to Run Your Freelance Business on a 6-Database Notion CRM &amp; 25% Tax Vault
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Replace disconnected spreadsheets and expensive SaaS subscriptions with a single interconnected Notion OS covering CRM, Sprint Delivery, Billable Hours, Itemized Invoices, Client Portals, and Tax-Safe Payouts.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. Why Most Notion Freelancer Templates Break Down
            </h2>
            <p>
              Cheap Notion templates only give you disconnected tables with hardcoded numbers. When a client pays an invoice deposit or adds extra sprint hours, nothing rolls up automatically—and at tax time you realize you spent money owed to taxes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              2. The 6 Connected Databases &amp; Key Formula 2.0 Automation
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Clients &amp; CRM Directory:</strong> Rolls up Total Invoiced, Open Balance, and live <code>Account Health</code> (<code>🚨 Balance Due</code> vs <code>✅ Clear</code>).</li>
              <li><strong>Projects &amp; Sprints Board:</strong> Computes Unicode <code>Visual Progress Bar</code> (e.g. <code>■■■■■■□□□□ 60%</code>) and <code>Deadline Health</code> (<code>🟢 On Track</code> vs <code>🚨 Past Due</code>).</li>
              <li><strong>Task &amp; Billable Hours Engine:</strong> Multiplies Hours Logged &times; Hourly Rate and rolls totals up into every project card.</li>
              <li><strong>Invoices &amp; Cash Receivables + Line-Item Tracker:</strong> Verifies invoice totals via <code>Line-Item Match</code> and tracks <code>✅ Settled</code>, <code>⏳ Pending</code>, or <code>🚨 Overdue</code>.</li>
              <li><strong>Income Ledger &amp; 25% Tax Vault:</strong> Automatically sets aside 25% of gross revenue minus payment fees to compute true <code>Net Take-Home</code>.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              Duplicate the Complete Workspace in 1 Click
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Includes the live 6-DB Notion Workspace, 5-section Shareable Client Portal Hub, MSA/SOW Contract Engine, and 4-Step Overdue Escalation scripts.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/product/freelancer-crm-income-tracker"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition"
              >
                View Freelancer CRM OS ($19) →
              </Link>
              <a
                href="https://peridot-beanie-f98.notion.site/Freelancer-Client-CRM-Income-Tracker-41f677fed3a781ab98c9f492d377570c"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition"
              >
                Preview Live Notion Demo ↗
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
