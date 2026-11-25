import { appName, chatgptPluginUrl, npmPackage as npmPackageName, npmUrl, plans, repoUrl, selfHostedPlan, supportEmail } from './shared';

/** The public origin. Every canonical, sitemap entry and JSON-LD url is built from it. */
export const siteUrl = 'https://zoteus.com';

/**
 * Canonical path for a route. The site is exported with `trailingSlash: true`, so every
 * served URL ends in a slash (GitHub Pages 301s `/pricing` to `/pricing/`). A canonical
 * must match the served URL exactly, so it always carries the slash too.
 */
export function canonicalPath(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return p.endsWith('/') ? p : `${p}/`;
}

export function absoluteUrl(path: string): string {
  return `${siteUrl}${canonicalPath(path)}`;
}

/**
 * Absolute form of a site-relative href that may carry a #fragment or ?query, or point
 * at a file. A page path gets the canonical trailing slash; a file path (its last
 * segment has an extension, e.g. /images/x.png or /llms-full.txt) is left as it is.
 */
export function absoluteHref(href: string): string {
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? '' : href.slice(cut);
  const last = path.slice(path.lastIndexOf('/') + 1);
  return `${siteUrl}${last.includes('.') ? path : canonicalPath(path)}${rest}`;
}

/**
 * Rewrites every site-relative Markdown link or image, `](/...)`, to an absolute
 * https://zoteus.com URL. llms.txt and the Markdown copies of the docs are read out of
 * context by crawlers and assistants, where a bare /docs/... path resolves to nothing.
 */
export function absoluteMarkdownLinks(markdown: string): string {
  return markdown.replace(/\]\((\/[^)\s]*)\)/g, (_m, href: string) => `](${absoluteHref(href)})`);
}

const author = {
  '@type': 'Person',
  name: 'Oscar Devos',
  url: 'https://github.com/oscardvs',
} as const;

/**
 * Pages about Zoteus elsewhere, each checked to load and to be about this project. `sameAs`
 * tells Google's knowledge graph and AI answer engines that these profiles and zoteus.com
 * are one thing, so what a directory or GitHub says about Zoteus is credited here. Only
 * listing pages go in: a directory's home page is not "the same as" Zoteus.
 */
export const profiles = [
  repoUrl,
  npmUrl,
  chatgptPluginUrl,
  'https://glama.ai/mcp/servers/@oscardvs/zoteus',
] as const;

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

/**
 * The logo Google may show beside results. Google wants a raster image of at least
 * 112 px, so this is the 180 px PNG, not the SVG favicon.
 */
const logo = { '@type': 'ImageObject', url: `${siteUrl}/apple-icon.png`, width: 180, height: 180 } as const;

const publisher = {
  '@type': 'Organization',
  '@id': organizationId,
  name: appName,
  url: `${siteUrl}/`,
  logo,
} as const;

/**
 * WebSite for the home page. Its `name` is what Google uses as the site name above a
 * result, where it shows "zoteus.com" today; `alternateName` covers how people write it.
 */
export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: appName,
    alternateName: ['Zoteus Zotero MCP server', 'zoteus.com'],
    url: `${siteUrl}/`,
    inLanguage: 'en',
    publisher: { '@id': organizationId },
  };
}

/** The Organization every page's publisher points at, with its profiles and a contact. */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    ...publisher,
    description: 'Zoteus makes an open-source MCP server that connects Zotero to Claude, ChatGPT and other AI assistants.',
    email: supportEmail,
    founder: author,
    sameAs: [...profiles],
  };
}

/** Home > Docs > page, so Google can show a breadcrumb trail instead of a bare URL. */
export function breadcrumbLd(page: { title: string; path: string }) {
  const docs = canonicalPath('/docs');
  const here = canonicalPath(page.path);
  const trail = [
    { name: appName, url: `${siteUrl}/` },
    { name: 'Docs', url: absoluteUrl(docs) },
    ...(here === docs ? [] : [{ name: page.title, url: absoluteUrl(here) }]),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: crumb.url })),
  };
}

/** "€69" -> 69, "Free" -> 0. Prices live in lib/shared.ts and are never repeated here. */
function priceNumber(price: string): number {
  const n = Number.parseFloat(price.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/**
 * SoftwareApplication for the home page. No aggregateRating: there are no collected
 * ratings, and inventing one is the kind of markup Google penalises. Offers are derived
 * from the plans array so the structured data can never disagree with /pricing.
 */
export function softwareApplicationLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${siteUrl}/#software`,
    name: appName,
    alternateName: ['Zoteus Zotero MCP server', npmPackageName],
    url: `${siteUrl}/`,
    description,
    applicationCategory: 'ReferenceApplication',
    applicationSubCategory: 'Model Context Protocol (MCP) server for Zotero',
    operatingSystem: 'macOS, Windows, Linux',
    softwareRequirements: 'Node.js 20.19 or newer, or the Claude Desktop extension bundle; a Zotero library',
    license: 'https://opensource.org/license/mit',
    isAccessibleForFree: true,
    downloadUrl: npmUrl,
    installUrl: absoluteUrl('/docs/connect-claude-to-zotero'),
    softwareHelp: { '@type': 'CreativeWork', url: absoluteUrl('/docs') },
    sameAs: [...profiles],
    author,
    publisher: { '@id': organizationId },
    offers: [selfHostedPlan, ...plans].map((plan) => ({
      '@type': 'Offer',
      name: `${appName} ${plan.name}`,
      price: priceNumber(plan.price),
      priceCurrency: 'EUR',
      description: [plan.period ? `per ${plan.period.replace('/', '')}` : 'self-hosted, free', plan.seats.toLowerCase()].join(', '),
      url: absoluteUrl('/pricing'),
    })),
    featureList: [
      'Hybrid keyword and semantic search over a Zotero library',
      'Passages from PDFs with page locators',
      'Bibliographies in any CSL style via citeproc-js',
      'Add items by DOI or arXiv id',
      'Create, edit, tag and organise items; reversible trash by default',
      'PDF highlights, underlines and notes anchored to a quoted passage',
      'Zotero group libraries',
      'Hosted connector for claude.ai and ChatGPT, or self-host the OAuth remote',
    ],
  };
}

/**
 * VideoObject for the home page recording. Every value is measured or recorded, not
 * estimated: the duration comes from the file (28s), and uploadDate is the day the
 * session was captured against the maintainer's own library. Google needs name,
 * description, thumbnailUrl and uploadDate before it will consider a video at all.
 */
export function demoVideoLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Zoteus answering a question from a Zotero library in claude.ai',
    description,
    thumbnailUrl: [`${siteUrl}/demo/claude-ai-poster.jpg`],
    uploadDate: '2026-09-06T20:51:59+02:00',
    duration: 'PT28S',
    contentUrl: `${siteUrl}/demo/claude-ai.mp4`,
    embedUrl: `${siteUrl}/#research-example`,
    isFamilyFriendly: true,
    inLanguage: 'en',
    publisher,
  };
}

/** FAQPage for a page that really renders those questions and answers on screen. */
export function faqPageLd(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/**
 * Questions and answers from a docs page's "## Frequently asked questions" section, read
 * out of the page's own processed Markdown: each `### Question` heading and the paragraph
 * under it. The visible section is the only source, so the FAQPage markup built from it
 * can never say something the page does not. Links, emphasis and code marks are reduced
 * to their text. Returns [] when the page has no such section.
 */
export function faqFromMarkdown(markdown: string): { q: string; a: string }[] {
  const section = /^## Frequently asked questions\b.*$([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(markdown);
  if (!section) return [];
  const plain = (s: string) =>
    s
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  return section[1]
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const newline = block.indexOf('\n');
      const heading = newline === -1 ? block : block.slice(0, newline);
      const body = newline === -1 ? '' : block.slice(newline + 1);
      return { q: plain(heading.replace(/\s*\[#[^\]]+\]\s*$/, '')), a: plain(body) };
    })
    .filter((item) => item.q && item.a);
}

/**
 * TechArticle for a docs page: title, description and canonical url, nothing invented.
 * dateModified is the git commit date of the .mdx file and is omitted when history is
 * unavailable, so the markup never claims a freshness the page cannot back up.
 */
export function techArticleLd(page: {
  title: string;
  description?: string;
  path: string;
  modified?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: page.title,
    description: page.description,
    url: absoluteUrl(page.path),
    inLanguage: 'en',
    ...(page.modified ? { dateModified: page.modified.toISOString() } : {}),
    author,
    publisher,
    about: { '@type': 'SoftwareApplication', name: appName, url: `${siteUrl}/` },
  };
}

/**
 * The home page title, the blue link in a Google result. It leads with what people type
 * ("zotero mcp" is the query this page must answer) and keeps the "· Zoteus" suffix every
 * other page carries through the title template. Under 60 characters so Google shows it whole.
 */
export const siteTitle = 'Zotero MCP server for Claude and ChatGPT · Zoteus';

/** "€7/month", read from the Individual plan so the snippet can never quote a stale price. */
export const hostedFrom =
  /€[\d.,]+\/month/.exec(plans.find((p) => p.id === 'individual')?.altPrice ?? '')?.[0] ?? '€7/month';

/**
 * The one meta description for the home page and the SoftwareApplication node: the grey
 * text under the link. Written for a person deciding whether to click, in the voice of
 * the hero. Under 155 characters so Google does not cut it.
 */
export const siteDescription = `Ask Claude or ChatGPT about your Zotero papers and get the passage back with its page number. It’s free and open source, or hosted from ${hostedFrom.replace('/month', ' a month')}.`;

/**
 * Open Graph and X card tags for one page. Next merges metadata one key deep, so a page
 * that sets `openGraph` at all replaces the root's whole object, image included: that is
 * how /pricing lost its share image. Every page with its own title goes through here.
 */
export function socialMetadata(page: { title: string; description: string; path: string; image: string; imageAlt?: string }) {
  const url = canonicalPath(page.path);
  const images = [{ url: page.image, width: 1200, height: 630, alt: page.imageAlt ?? page.title }];
  return {
    openGraph: {
      type: 'website' as const,
      url,
      siteName: appName,
      locale: 'en_US',
      title: page.title,
      description: page.description,
      images,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: page.title,
      description: page.description,
      images: [page.image],
    },
  };
}
