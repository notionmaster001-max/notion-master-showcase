'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LegalDocType } from '../types';
import { LegalModal } from './LegalModal';

interface FooterProps {
  onOpenLegal?: (type: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const [internalLegalModal, setInternalLegalModal] = useState<LegalDocType | null>(null);

  const handleLegalClick = (type: LegalDocType) => {
    if (onOpenLegal) {
      onOpenLegal(type);
    } else {
      setInternalLegalModal(type);
    }
  };

  return (
    <>
      <footer className="border-t border-zinc-200 bg-white pt-12 pb-24 md:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-100">
            {/* Brand Column */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-zinc-950">
                  Notion Master Studio
                </span>
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600 border border-zinc-200">
                  Systems &amp; Automation
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-500 leading-relaxed max-w-sm">
                Ready-to-import n8n workflow kits, custom Notion CRMs, Next.js 16 boilerplates, and fixed-scope engineering setups.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="mailto:notionmaster001@gmail.com?subject=Notion%20Master%20Studio%20Project%20Inquiry"
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 transition"
                >
                  notionmaster001@gmail.com
                </a>
                <a
                  href="https://notionmaster001.gumroad.com"
                  target="_blank"
                  rel="noopener"
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition"
                >
                  Gumroad Store ↗
                </a>
              </div>
            </div>

            {/* Popular Kits */}
            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">
                Notion &amp; n8n Kits
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-zinc-600">
                <li>
                  <Link href="/product/freelancer-crm-income-tracker" className="hover:text-zinc-950 transition">
                    Freelancer Client CRM (Notion)
                  </Link>
                </li>
                <li>
                  <Link href="/product/leadtriage-ai-n8n" className="hover:text-zinc-950 transition">
                    LeadTriage AI™ (Gmail &amp; Sheets)
                  </Link>
                </li>
                <li>
                  <Link href="/product/clinicbook-ai-n8n" className="hover:text-zinc-950 transition">
                    ClinicBook AI™ (WhatsApp Booking)
                  </Link>
                </li>
                <li>
                  <Link href="/product/docchase-ai-n8n" className="hover:text-zinc-950 transition">
                    DocChase AI™ (Client Onboarding)
                  </Link>
                </li>
                <li>
                  <Link href="/product/tokenaudit-kit" className="hover:text-zinc-950 transition">
                    TokenAudit Kit™ (AI FinOps)
                  </Link>
                </li>
                <li>
                  <Link href="/product/ai-saas-pro" className="hover:text-zinc-950 transition">
                    AI SaaS Pro™ (Next.js 16)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Free Tools & Guides */}
            <div className="md:col-span-3">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">
                Free Tools &amp; Guides
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-zinc-600">
                <li>
                  <Link href="/freebies" className="hover:text-zinc-950 transition">
                    Free Developer Kits ($0)
                  </Link>
                </li>
                <li>
                  <Link href="/calculator" className="hover:text-zinc-950 transition">
                    AI Token Cost Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/guides/freelancer-client-crm-income-tracker-notion" className="hover:text-zinc-950 transition">
                    Freelancer CRM &amp; 25% Tax Vault Guide
                  </Link>
                </li>
                <li>
                  <Link href="/guides/n8n-clinic-booking-whatsapp-reminders" className="hover:text-zinc-950 transition">
                    n8n WhatsApp Reminder Guide
                  </Link>
                </li>
                <li>
                  <Link href="/guides/n8n-ai-lead-scoring-gmail-autodrafter" className="hover:text-zinc-950 transition">
                    n8n AI Lead Scorer Tutorial
                  </Link>
                </li>
                <li>
                  <Link href="/guides/reduce-claude-code-cursor-token-costs" className="hover:text-zinc-950 transition">
                    Slash Claude &amp; Cursor Costs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Studio Navigation */}
            <div className="md:col-span-2">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-900">
                Studio
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-zinc-600">
                <li>
                  <Link href="/store" className="hover:text-zinc-950 transition">
                    All Products Store
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-zinc-950 transition">
                    Services &amp; Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-zinc-950 transition">
                    Engineering Guides
                  </Link>
                </li>
                <li>
                  <Link href="/#hire" className="hover:text-zinc-950 transition">
                    Book Custom Build
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Links Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
              <button
                type="button"
                onClick={() => handleLegalClick('license')}
                className="hover:text-zinc-950 cursor-pointer"
              >
                Commercial License
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleLegalClick('refund')}
                className="hover:text-zinc-950 cursor-pointer"
              >
                Refund Policy
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleLegalClick('terms')}
                className="hover:text-zinc-950 cursor-pointer"
              >
                Terms
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleLegalClick('privacy')}
                className="hover:text-zinc-950 cursor-pointer"
              >
                Privacy
              </button>
            </div>

            <div className="text-right text-[11px] text-zinc-400">
              © {new Date().getFullYear()} NotionMaster Studio · Notion Master Studio.
            </div>
          </div>
        </div>
      </footer>

      <LegalModal
        type={internalLegalModal}
        onClose={() => setInternalLegalModal(null)}
        onSelectType={setInternalLegalModal}
      />
    </>
  );
};