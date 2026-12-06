import React from 'react';
import { Metadata } from 'next';
import { Header } from '../../components/Header';
import { StoreCatalog } from '../../components/StoreCatalog';
import { Footer } from '../../components/Footer';
import { PRODUCTS } from '../../data/products';

export const metadata: Metadata = {
  title: `${PRODUCTS.length} Notion CRMs, n8n Workflows & Next.js Kits | NotionMaster Studio`,
  description: `Browse ${PRODUCTS.length} ready-to-import n8n automations, Notion Business OS templates, Next.js 16 SaaS kits, and $0 free developer tools.`,
  alternates: {
    canonical: 'https://notion-master-showcase-two.vercel.app/store',
  },
  openGraph: {
    title: 'Products Store — Notion Master Studio',
    description:
      'Instant-download Notion CRMs, n8n AI workflows, SaaS starter kits, and free automation utilities.',
    url: 'https://notion-master-showcase-two.vercel.app/store',
    siteName: 'Notion Master Studio',
    type: 'website',
  },
};

export default function StorePage() {
  const jsonLdStore = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Notion Master Studio Products Store',
    url: 'https://notion-master-showcase-two.vercel.app/store',
    description: `${PRODUCTS.length} production Notion systems, n8n automation kits, Next.js starters, and free utilities.`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.name,
        url: `https://notion-master-showcase-two.vercel.app/product/${p.id}`,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdStore) }}
      />
      <Header />

      <main>
        <StoreCatalog
          id="store-catalog"
          headingAs="h1"
          eyebrow={`PRODUCTS STORE · ${PRODUCTS.length} SYSTEMS & FREE TOOLS`}
          title="Notion Master Products Store"
          subtitle="Click any system to inspect deliverables or purchase instantly via Gumroad checkout with perpetual commercial license."
          showServicesHint
        />
      </main>

      <Footer />
    </div>
  );
}
