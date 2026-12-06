import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://notion-master-showcase-two.vercel.app"),
  title: "NotionMaster Studio — Notion CRM Systems, n8n Automations & Next.js Kits",
  description:
    "NotionMaster Studio (Notion Master): Custom Notion CRMs like Freelancer Client CRM & Income Tracker, ready-to-import n8n AI workflows, and Next.js 16 kits.",
  keywords: [
    "NotionMaster",
    "NotionMaster Studio",
    "Notion Master Studio",
    "notionmaster001",
    "Freelancer Client CRM Notion template",
    "n8n workflow templates",
    "custom notion crm system",
    "n8n whatsapp appointment reminder",
    "n8n gmail auto drafter",
    "Next.js 16 AI SaaS boilerplate",
    "Claude Code token calculator",
  ],
  alternates: {
    canonical: "https://notion-master-showcase-two.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "NotionMaster Studio — Notion CRM Systems, n8n Automations & Next.js Kits",
    description:
      "Ready-to-import n8n AI workflows, Notion Business OS templates, free developer utilities, and custom automation services.",
    url: "https://notion-master-showcase-two.vercel.app",
    siteName: "Notion Master Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://notion-master-showcase-two.vercel.app/products/26-ai-saas-pro.jpg",
        width: 1024,
        height: 1024,
        alt: "Notion Master Studio — n8n Automations, Notion Systems & Next.js Kits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notion Systems, n8n Automations & Next.js Kits",
    description:
      "Production n8n workflows, Notion workspaces, Next.js 16 boilerplates, and free AI tools.",
    images: ["https://notion-master-showcase-two.vercel.app/products/26-ai-saas-pro.jpg"],
  },
  verification: {
    google: ["googlea25a923901d92933", "hUk9rz_ONxLhHGPZ4zCPSa42fJ4BeOdYUSGQBnTM-CQ"],
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-white text-slate-900">
      <body className="min-h-screen bg-white text-slate-900 antialiased selection:bg-slate-900 selection:text-white">
        {children}
        <Analytics />
        {/* Gumroad Official 1-Click Checkout Modal Overlay Script */}
        <Script src="https://gumroad.com/js/gumroad.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}