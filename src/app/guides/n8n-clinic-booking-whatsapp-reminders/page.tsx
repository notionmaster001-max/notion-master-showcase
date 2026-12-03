import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

const BASE = 'https://notion-master-showcase-two.vercel.app';
const PAGE_URL = `${BASE}/guides/n8n-clinic-booking-whatsapp-reminders`;

export const metadata: Metadata = {
  title: 'n8n Clinic Booking & WhatsApp Reminders Setup Guide',
  description:
    'Learn how to build conflict-free Google Calendar appointment bookings, E.164 phone normalization, 24h WhatsApp reminders, and Google Review loops in n8n.',
  keywords: [
    'n8n whatsapp appointment reminder',
    'n8n google calendar booking workflow',
    'clinic no show reminder automation',
    'whatsapp cloud api n8n template',
    'dental clinic booking automation',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'n8n Clinic Booking & WhatsApp Reminders Setup Guide',
    description:
      'Eliminate double-bookings and cut clinic no-shows with live Google Calendar conflict checks and 24-hour Meta WhatsApp Cloud reminders.',
    url: PAGE_URL,
    siteName: 'Notion Master Studio',
    type: 'article',
    images: [{ url: `${BASE}/products/29-clinicbook-ai.jpg`, width: 1024, height: 1024 }],
  },
};

export default function ClinicBookingWhatsappGuide() {
  const jsonLdArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'How to Build Conflict-Free Clinic Bookings & 24h WhatsApp Reminders in n8n',
    url: PAGE_URL,
    description:
      'Step-by-step architecture for local clinic appointment scheduling, Google Calendar overlap checking, and zero-duplicate WhatsApp Cloud API reminders.',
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
          <span className="text-slate-900 font-semibold truncate">n8n Clinic Booking &amp; WhatsApp</span>
        </nav>

        <header className="mb-10">
          <div className="inline-flex items-center gap-2 rounded bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-mono text-xs text-emerald-700 font-semibold mb-3">
            <span>n8n v1.60+ · Google Calendar · WhatsApp Cloud API</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            How to Build Clinic Booking &amp; 24h WhatsApp Reminders in n8n
          </h1>
          <p className="mt-4 font-mono text-sm sm:text-base text-slate-600 leading-relaxed">
            Turn static clinic contact forms into real-time Google Calendar bookings with conflict detection, automatic E.164 WhatsApp confirmations, and zero-duplicate 24h reminders.
          </p>
        </header>

        <div className="prose prose-slate max-w-none font-sans text-slate-800 leading-relaxed space-y-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              1. Why Simple Webhook-to-Calendar Flows Double-Book Patients
            </h2>
            <p>
              Most basic tutorials wire a Webflow or WordPress form straight into a <strong>Google Calendar: Create Event</strong> node. In a real dental clinic, medspa, or physiotherapy practice, that fails immediately: two patients request 2:00 PM on Tuesday, staff miss manual phone reformatting (<code>07700 900123</code> breaks WhatsApp Cloud API), and missed appointments cost hundreds in lost chair time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              2. Real-Time Interval Overlap Check + Alternative Slots
            </h2>
            <p>
              Before creating any event, query existing events via <code>Google Calendar: getAll</code> for the requested date and check interval intersections:
            </p>
            <div className="rounded-xl bg-slate-900 p-5 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre>{`// Conflict check + E.164 WhatsApp normalizer inside n8n Code Node
const reqStart = new Date(item.requestedStart).getTime();
const reqEnd = reqStart + 30 * 60 * 1000;

const hasConflict = calendarEvents.some(ev => {
  const evStart = new Date(ev.start.dateTime || ev.start.date).getTime();
  const evEnd = new Date(ev.end.dateTime || ev.end.date).getTime();
  return reqStart < evEnd && reqEnd > evStart;
});

// Strip spaces/leading zero -> clean E.164 without '+'
const cleanPhone = rawPhone.replace(/\\D/g, '').replace(/^0+/, DEFAULT_CC);`}</pre>
            </div>
            <p>
              If <code>hasConflict</code> is true, scan open 30-minute windows between 09:00 and 17:00 and generate a front-desk reschedule email with 2 suggested open slots instead of rejecting the lead.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              3. Zero-Duplicate 24h WhatsApp Reminders &amp; Google Reviews
            </h2>
            <p>
              Run a second hourly schedule workflow against your <code>Appointments</code> Google Sheet. Only send a 24h Meta WhatsApp approved template when <code>reminder_24h_sent !== &apos;TRUE&apos;</code> and immediately write back <code>TRUE</code>. Repeat the same flag pattern (<code>review_request_sent</code>) 2h–48h after <code>status = completed</code> to collect Google Reviews on autopilot.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border-2 border-zinc-900 bg-zinc-950 p-8 text-white shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="rounded bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                  Import in 10 Minutes
                </span>
                <h3 className="mt-2 text-2xl font-black text-white">
                  Download ClinicBook AI™ (2 Production n8n Workflows)
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-300 max-w-xl">
                  Includes both tested JSON workflows, 12-column Appointments Sheet CSV, sample conflict payloads, and Error Trigger alerting.
                </p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <Link
                  href="/product/clinicbook-ai-n8n"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs font-bold text-zinc-950 hover:bg-zinc-200 transition whitespace-nowrap"
                >
                  <span>Inspect ClinicBook AI™ ($39) →</span>
                </Link>
                <Link href="/services" className="text-center font-mono text-[11px] text-zinc-400 hover:text-white">
                  Or book custom setup ($175)
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
