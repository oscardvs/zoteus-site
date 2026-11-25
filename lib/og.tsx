import { ImageResponse } from 'next/og';

/**
 * The share card every page uses: the 1200x630 image Slack, LinkedIn, WhatsApp, iMessage,
 * X, Discord and Facebook show under a pasted zoteus.com link.
 *
 * It follows the site, not the docs framework: white page, near-black IBM Plex Sans, the
 * Zoteus logo, and the yellow highlighter as the one decoration. The title and description
 * are clamped to a fixed number of lines so a long docs description can never run into
 * the footer, which the stock fumadocs card did on every page.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;

const INK = '#141518';
const MUTED = '#4d5057';
const RULE = '#e3e4e7';
const MARK = '#ffea68';

/**
 * IBM Plex Sans from Google Fonts, cut down to the characters this card draws. Without a
 * browser User-Agent Google serves TrueType, which Satori reads (it cannot read woff2).
 * The build already depends on Google Fonts through next/font, so this adds no new host.
 * On a failed fetch the card falls back to the bundled font rather than failing the build.
 */
async function plex(weight: 400 | 600, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
    if (!src) throw new Error('no TrueType source in the Google Fonts response');
    const res = await fetch(src);
    if (!res.ok) throw new Error(`font download answered ${res.status}`);
    return await res.arrayBuffer();
  } catch (err) {
    console.warn(`[og] IBM Plex Sans ${weight} unavailable, using the default font:`, err);
    return null;
  }
}

function Logo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect width="24" height="24" rx="5" fill="#1d1713" />
      <path d="M6.5 6h11v2.1L9.7 15.9h7.8V18h-11v-2.1L14.3 8.1H6.5z" fill="#f6f3ed" />
    </svg>
  );
}

/**
 * A title whose `mark` phrase gets the highlighter. Satori lays out flex items, not inline
 * text, so each word is its own item and the row wraps; a marked word carries the yellow
 * behind it and behind the space that follows, so a marked phrase reads as one stroke.
 */
function Title({ text, mark, size }: { text: string; mark?: string; size: number }) {
  const start = mark ? text.indexOf(mark) : -1;
  const words: { w: string; marked: boolean; last: boolean }[] = [];
  let pos = 0;
  for (const w of text.split(' ')) {
    const at = text.indexOf(w, pos);
    pos = at + w.length;
    // A word belongs to the mark when it starts inside it; trailing punctuation stays inside.
    const marked = start !== -1 && at >= start && at < start + mark!.length;
    words.push({ w, marked, last: false });
  }
  words.forEach((word, i) => {
    word.last = !words[i + 1]?.marked;
  });
  const space = size * 0.26;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: size, fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.015em', color: INK }}>
      {words.map(({ w, marked, last }, i) => {
        // Keep sentence punctuation out of the yellow, the way a pen stops at the word.
        const tail = marked && last ? (/[.,:;!?]$/.exec(w)?.[0] ?? '') : '';
        const body = tail ? w.slice(0, -1) : w;
        return (
          <div key={i} style={{ display: 'flex', marginRight: marked && !last ? 0 : space }}>
            <span
              style={
                marked
                  ? { background: MARK, padding: `0 ${last ? size * 0.08 : space}px 0 ${i === 0 || words[i - 1].marked ? 0 : size * 0.08}px` }
                  : {}
              }
            >
              {body}
            </span>
            {tail ? <span>{tail}</span> : null}
          </div>
        );
      })}
    </div>
  );
}

export interface OgCardProps {
  title: string;
  /** A phrase inside `title` to draw the highlighter behind. */
  mark?: string;
  description?: string;
  /** Top-right label: the section the page belongs to. */
  section?: string;
  /** Bottom-left line. */
  footer?: string;
}

/** Title size steps down with length so a long docs title still fits in three lines. */
function titleSize(title: string): number {
  if (title.length <= 48) return 68;
  if (title.length <= 72) return 60;
  return 52;
}

export async function ogImage({
  title,
  mark,
  description,
  section,
  footer = 'Zotero MCP server for Claude and ChatGPT',
}: OgCardProps): Promise<ImageResponse> {
  const size = titleSize(title);
  // The ellipsis is drawn by lineClamp, not by the text, so it has to be asked for.
  const regularText = `${description ?? ''}${section ?? ''}${footer}zoteus.com…`;
  const [regular, semibold] = await Promise.all([plex(400, regularText), plex(600, `${title}Zoteus`)]);
  const fonts = [
    ...(regular ? [{ name: 'Plex', data: regular, weight: 400 as const, style: 'normal' as const }] : []),
    ...(semibold ? [{ name: 'Plex', data: semibold, weight: 600 as const, style: 'normal' as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#ffffff',
          padding: '56px 72px 48px',
          fontFamily: fonts.length ? 'Plex' : undefined,
          color: INK,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Logo size={52} />
            <span style={{ marginLeft: 18, fontSize: 34, fontWeight: 600, letterSpacing: '-0.01em' }}>Zoteus</span>
          </div>
          {section ? <span style={{ fontSize: 26, color: MUTED }}>{section}</span> : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flexGrow: 1 }}>
          <Title text={title} mark={mark} size={size} />
          {description ? (
            <div
              style={{
                display: 'block',
                marginTop: 28,
                fontSize: 30,
                lineHeight: 1.4,
                color: MUTED,
                lineClamp: title.length > 48 ? 2 : 3,
              }}
            >
              {description}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `2px solid ${RULE}`,
            paddingTop: 24,
            fontSize: 24,
            color: MUTED,
          }}
        >
          <span>{footer}</span>
          <span style={{ color: INK, fontWeight: 400 }}>zoteus.com</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
