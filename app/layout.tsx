import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import StaticSearchDialog from '@/components/search-dialog';
import { Analytics } from '@/components/analytics';
import type { Metadata } from 'next';
import { siteDescription, siteTitle, siteUrl, socialMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s · Zoteus',
  },
  description: siteDescription,
  applicationName: 'Zoteus',
  keywords: [
    'Zotero MCP server',
    'connect Claude to Zotero',
    'connect ChatGPT to Zotero',
    'Zotero ChatGPT',
    'ChatGPT Zotero MCP',
    'Zotero Claude Desktop',
    'Zotero Claude Code',
    'Zotero Cursor MCP',
    'Zotero Model Context Protocol',
    'Zotero group library AI',
    'reference manager MCP',
    'citations MCP',
    'semantic search',
  ],
  authors: [{ name: 'Oscar Devos', url: 'https://github.com/oscardvs' }],
  creator: 'Oscar Devos',
  verification: {
    google: 'n3uN6M388ud5SIQrIYM5YZYezN9_LHSjymWDSnUvI5E',
  },
  /* The home card. A share card reads title, then description, then image, so the title
     says what Zoteus is and the image carries the hero line. */
  ...socialMetadata({
    title: 'Zoteus: a Zotero MCP server for Claude and ChatGPT',
    description: siteDescription,
    path: '/',
    image: '/og/home/image.png',
    imageAlt: 'Ask Claude or ChatGPT about the papers in your Zotero library. Zoteus, a Zotero MCP server.',
  }),
  robots: { index: true, follow: true },
};

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-plex',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${plex.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ SearchDialog: StaticSearchDialog }}>
          {children}
        </RootProvider>
        <Analytics />
      </body>
    </html>
  );
}
