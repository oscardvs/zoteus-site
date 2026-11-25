import { ogImage } from '@/lib/og';
import { hostedFrom } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = false;

/** The home share card: the hero line, with the same highlighter mark the page draws. */
export function GET() {
  return ogImage({
    title: 'Ask Claude or ChatGPT about the papers in your Zotero library.',
    mark: 'your Zotero library.',
    description: 'Get the passage back with its page number, so you can check it.',
    section: 'Zotero MCP server',
    footer: `Free and open source, or hosted from ${hostedFrom}`,
  });
}
