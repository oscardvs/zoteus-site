import { ogImage } from '@/lib/og';
import { hostedFrom } from '@/lib/seo';
import { plans } from '@/lib/shared';

export const dynamic = 'force-static';
export const revalidate = false;

/** The /pricing share card. Every price is read from the plans, never typed here. */
export function GET() {
  const line = plans
    .map((p) => {
      const trial = p.trial ? /^\d+ days free/.exec(p.trial)?.[0] : undefined;
      return `${p.name} ${p.price}${p.period} ${trial ? `with ${trial}` : `for ${p.seats.toLowerCase()}`}.`;
    })
    .join(' ');
  return ogImage({
    title: `Free on your computer. Hosted from ${hostedFrom}.`,
    mark: 'Free on your computer.',
    description: line,
    section: 'Pricing',
  });
}
