export const appName = 'Zoteus';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'oscardvs',
  repo: 'zoteus',
  branch: 'main',
};

export const npmPackage = '@oscardvs/zoteus';
export const installCmd = 'npx -y @oscardvs/zoteus';

export const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
export const npmUrl = `https://www.npmjs.com/package/${npmPackage}`;

/** Contact for privacy/data requests. Set up an email forward to a real inbox. */
export const contactEmail = 'privacy@zoteus.com';
/** General/support contact (Namecheap forward → your inbox). */
export const supportEmail = 'support@zoteus.com';
/** Sales/pilot contact for lab and department enquiries. */
export const salesEmail = 'support@zoteus.com';
/** Operator legal entity. Governing-law jurisdiction = Belgium (wired into /terms + /privacy, 1 June 2026). */
export const operator = 'Oscar Devos (“Zoteus”)';
/** Governing-law jurisdiction for the Terms; EU consumer home-country mandatory rights are preserved. */
export const jurisdiction = 'Belgium';

/** The live hosted connector URL subscribers add in claude.ai (and self-hosters' equivalent in ChatGPT). */
export const connectorUrl = 'https://mcp.zoteus.com/mcp';
/** The public Zoteus listing in ChatGPT's plugin directory, published 2026-11-05. */
export const chatgptPluginUrl = 'https://chatgpt.com/plugins/plugin_asdk_app_6adcac3c4d8c81918b04f04ec0640974';
/** Master switch for hosted-tier sales. Flip to false to pause new subscriptions. */
export const hostedLive: boolean = true;

/**
 * Booking link for the free 15-minute setup call that every pilot starts with.
 * bookingLive=false falls back to a mailto so the CTA is never a dead end.
 */
export const bookingLive: boolean = true;
export const bookingUrl = 'https://cal.com/oscardvs/zoteus-setup';

/** Where a "book a call" CTA should actually point today. */
export const bookingHref = bookingLive
  ? bookingUrl
  : `mailto:${salesEmail}?subject=${encodeURIComponent('Zoteus lab pilot')}`;

/* ── Plans ────────────────────────────────────────────────────────────────
 * Self-hosting stays free with every feature, deliberately and permanently.
 * The paid tiers sell hosting, seats and support time, never features.
 * Checkout links are Polar (merchant of record: it handles EU VAT and receipts).
 * ─────────────────────────────────────────────────────────────────────── */

/**
 * Polar checkout links. Each offers BOTH billing periods for its tier: the customer
 * switches between monthly and annual inside the Polar checkout itself.
 *
 * The `utm_*` parameters are not for a campaign tool. Polar opens a new Checkout session on
 * every plain GET of one of these links, so crawlers, link-preview bots and mail scanners
 * manufacture sessions that look exactly like abandoned carts. Tagging the links makes a
 * checkout that came from this page self-identifying, and leaves everything untagged as
 * something that never was a person.
 *
 * `product_id` on the Lab link pins the monthly price. Polar preselects whichever product is
 * listed first on the link, which was the EUR 990/year one, while the pricing page headlines
 * Lab at EUR 99/month: a lab clicking a EUR 99 button was being asked for EUR 990. Naming the
 * product here makes the default explicit rather than a consequence of list order.
 */
const CHECKOUT_UTM = 'utm_source=zoteus.com&utm_medium=pricing&utm_campaign=subscribe';

/** Zoteus Lab (Monthly), EUR 99/mo, the price the pricing page headlines. */
const LAB_MONTHLY_PRODUCT_ID = '5ab2b011-ba36-450a-b780-cd3b84fa9517';

export const individualCheckout = `https://buy.polar.sh/polar_cl_8aWnHqVFlhuJLZxmPWnMXugrOFLdEv7hreOn114kR0O?${CHECKOUT_UTM}`;
export const labCheckout = `https://buy.polar.sh/polar_cl_VVi2Q157BpM3riRNxmvgLg4kv8V7V9TaojZh71Eebim?product_id=${LAB_MONTHLY_PRODUCT_ID}&${CHECKOUT_UTM}`;

export type PlanCta = 'checkout' | 'install' | 'contact';

export interface Plan {
  id: string;
  name: string;
  seats: string;
  /** Headline price and the period it is quoted in. */
  price: string;
  period: string;
  /** Secondary price line, e.g. the annual equivalent. Empty when there isn't one. */
  altPrice: string;
  blurb: string;
  features: string[];
  cta: PlanCta;
  /** Polar checkout links. Empty string = not yet created. */
  checkout: string;
  checkoutAlt: string;
  highlight: boolean;
  /** Short badge shown next to the plan name on /pricing, e.g. "Most researchers". */
  badge?: string;
  /** Free-trial line shown under the price on /pricing. Omit when the plan has no trial. */
  trial?: string;
}

/**
 * The free, MIT-licensed local install. Not a card on /pricing (the grid sells hosting),
 * but llms.txt, the home page strip and the structured-data offers still list it first.
 */
export const selfHostedPlan: Plan = {
  id: 'self-hosted',
  name: 'Self-hosted',
  seats: 'Unlimited',
  price: 'Free',
  period: '',
  altPrice: 'Forever',
  blurb: 'MIT-licensed. Run it yourself.',
  features: [
    'Every feature, no paywall',
    'Local-first; your machine, your keys',
    'Self-host the OAuth remote for a team',
    'Community support on GitHub',
  ],
  cta: 'install',
  checkout: '',
  checkoutAlt: '',
  highlight: false,
};

/** The paid hosted tiers, in the order /pricing shows them. */
export const plans: Plan[] = [
  {
    id: 'individual',
    name: 'Individual',
    seats: '1 person',
    price: '€69',
    period: '/year',
    altPrice: 'or €7/month',
    blurb: 'One researcher, nothing to run.',
    features: [
      'Connect in claude.ai or ChatGPT with one URL',
      'Personal or permitted group library, for one researcher',
      'Per-user Zotero login, encrypted at rest',
      'Always on, maintained and updated',
      'Email support · cancel anytime',
    ],
    cta: 'checkout',
    checkout: individualCheckout,
    checkoutAlt: '',
    highlight: true,
    badge: 'Most researchers',
    trial: '14 days free, then €69/year. Cancel anytime.',
  },
  {
    id: 'lab',
    name: 'Lab',
    seats: 'Up to 10 seats',
    price: '€99',
    period: '/month',
    altPrice: 'or €990/year, two months free',
    blurb: 'Your whole group, on your shared Zotero group library.',
    features: [
      'Everything in Individual, for 10 people',
      'Shared billing for your research team',
      'A 15-minute setup call with us',
      'Priority email support',
      'Invoicing and purchase orders',
    ],
    cta: 'checkout',
    checkout: labCheckout,
    checkoutAlt: '',
    highlight: false,
    badge: 'Most labs',
  },
  {
    id: 'department',
    name: 'Department',
    seats: 'Up to 50 seats',
    price: '€299',
    period: '/month',
    altPrice: 'or €2,990/year',
    blurb: 'A faculty, library or institute.',
    features: [
      'Everything in Lab, for up to 50 people',
      'Onboarding session for your researchers',
      'Data Processing Addendum (GDPR Art. 28)',
      'Procurement paperwork handled',
      'Named contact for your institution',
    ],
    cta: 'contact',
    checkout: '',
    checkoutAlt: '',
    highlight: false,
  },
];

export const planById = (id: string) => plans.find((p) => p.id === id);

/** Whether any paid plan has a live checkout link yet. */
export const anyCheckoutLive = plans.some((p) => p.cta === 'checkout' && p.checkout !== '');

/* ── Analytics ────────────────────────────────────────────────────────────
 * Umami Cloud, EU (Germany) region. Cookieless, no IP stored, no cross-site
 * identifier, so no consent banner is required (ePrivacy Art. 5(3) is not
 * engaged: nothing is written to or read from the visitor's device).
 * The website id is public by design; it ships in the page source.
 *
 * analyticsEnabled is the SINGLE gate. It turns on the tracker AND the
 * matching section of /privacy together, so the site can never track without
 * disclosing it. Until the id is pasted in, both stay off.
 * ─────────────────────────────────────────────────────────────────────── */
export const analyticsLive: boolean = true;
/** From the Umami dashboard: Settings → Websites → your site → Edit. */
export const umamiWebsiteId: string = '194a92db-fe9a-464d-a6ba-8bce8e411949';
export const umamiSrc = 'https://cloud.umami.is/script.js';
/** Hostname allowlist; the tracker no-ops anywhere else (localhost, forks). */
export const analyticsDomains = 'zoteus.com';

export const analyticsEnabled =
  analyticsLive && umamiWebsiteId !== '' && !umamiWebsiteId.startsWith('PASTE-');

/**
 * The one description of the home page recording: the video's aria-label and the
 * description in its VideoObject markup, so the two can never drift apart. It lives
 * here rather than in the client component because a server component cannot read a
 * plain export out of a 'use client' module (Next hands it a client reference).
 */
/** Alt text and caption source for the ChatGPT phone recording on the home page. */
export const CHATGPT_DEMO_DESCRIPTION =
  'The ChatGPT app on an iPhone with the Zoteus plugin: asked for Yann LeCun\'s latest paper, it adds the paper and its PDF to a Zotero collection, highlights and comments on the PDF, and explains the paper with page numbers.';

export const DEMO_VIDEO_DESCRIPTION =
  'Claude in the browser answers a question about the Zotero library through Zoteus: it lists the seven JEPA papers, quotes the I-JEPA passage with its page, and gives APA references.';
