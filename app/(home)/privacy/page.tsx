import type { Metadata } from 'next';
import { socialMetadata } from '@/lib/seo';
import Link from 'next/link';
import { LegalPage, Sec } from '@/components/legal-page';
import { analyticsEnabled, contactEmail, operator } from '@/lib/shared';

const description = 'What Zoteus stores, why, and your rights, for the open-source connector and the optional hosted tier.';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description,
  alternates: { canonical: '/privacy/' },
  ...socialMetadata({ title: 'Privacy Policy · Zoteus', description, path: '/privacy/', image: '/og/home/image.png' }),
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="8 December 2026"
      intro={
        <>
          Zoteus, operated by {operator}, is an open-source connector between your Zotero library
          and AI assistants. This policy covers the website, the self-hosted connector, and the
          optional <Link href="/pricing">hosted tier</Link>. The short version: if you self-host,
          we never see your data; if you use the hosted tier, we store the minimum needed to run it
          for you, encrypted, and you can delete it at any time.
        </>
      }
    >
      <Sec h="Summary for the hosted connector">
        <p>
          This is the short form of everything below, for people who connect Zoteus to Claude or
          ChatGPT through the hosted service.
        </p>
        <ul>
          <li>
            <strong>Categories of personal data collected:</strong> your Zotero login (an API key,
            your Zotero user id and username); your account email and subscription status; the
            library content you ask Zoteus to read or index (item details, notes, annotations and
            passages from your documents); and operational logs (request time, path, status and
            duration, with secrets redacted).
          </li>
          <li>
            <strong>Purposes:</strong> to read and write your Zotero library when you ask, to search
            it, to check that your subscription is active, and to keep the service reliable and
            secure. We do not use your data for advertising, profiling or training models.
          </li>
          <li>
            <strong>Categories of recipients:</strong> Zotero (your own account); the AI service you
            connect, which receives what a tool returns; our hosting provider (Google Cloud); our
            payment provider (Polar); and OpenAI, which turns item text and search queries into
            embeddings for search by meaning. We do not sell data.
          </li>
          <li>
            <strong>Retention:</strong> your encrypted key and your search indexes are kept while
            your subscription is active and deleted within 30 days of cancellation, or sooner on
            request. Operational logs are deleted within 30 days.
          </li>
          <li>
            <strong>Your controls:</strong> revoke the key in your Zotero account to cut off access
            at once, disconnect Zoteus in Claude or ChatGPT, cancel in the Polar customer portal, or
            email <a href={`mailto:${contactEmail}`}>{contactEmail}</a> to have your stored data
            deleted or exported.
          </li>
        </ul>
      </Sec>

      <Sec h="Self-hosting: we collect nothing">
        <p>
          The open-source connector runs on <strong>your own machine or server</strong>. Your Zotero
          credentials and library data are processed on that machine. Retrieved passages, metadata and notes are returned to the AI client you choose and may be sent to its cloud service. Local embeddings keep embedding computation on the connector host; they do not make a cloud AI conversation local. Optional API embeddings send text and queries to that provider. Zotero, identifier resolvers and scholarly services receive requests when used. Opt-in update checks contact GitHub.
        </p>
      </Sec>

      {analyticsEnabled && (
        <Sec h="Website analytics">
          <p>
            This website, and only this website, uses <a href="https://umami.is" target="_blank" rel="noreferrer">Umami</a>,
            a cookieless analytics tool, hosted in Umami Cloud’s <strong>EU region (Germany)</strong>. It sets
            <strong> no cookies</strong> and writes nothing to your device, stores <strong>no IP address</strong>
            (your IP is hashed in memory to derive a country, and the hash is discarded daily), gives you
            <strong> no persistent identifier</strong>, and cannot follow you to any other site.
          </p>
          <p>
            What we see is aggregate: which pages were viewed, which site referred you, country, browser and
            device type, and whether the <em>Subscribe</em> and <em>book a call</em> buttons were clicked. We use
            it to find out which pages and which referrers are worth the effort, nothing more. There is no
            advertising, no profiling, and no data sold or shared onward.
          </p>
          <p>
            Because nothing is stored on or read from your device, no consent banner is required under Article
            5(3) of the ePrivacy Directive (Article 129 of the Belgian Electronic Communications Act). We rely on
            our legitimate interest in understanding how the site is used (<strong>Article 6(1)(f) GDPR</strong>).
            If your browser sends a “Do Not Track” signal we record nothing at all, you can opt out entirely by
            setting the <code>umami.disabled</code> key in your browser’s local storage to <code>1</code>, and you
            can object at any time by writing to us.
          </p>
          <p>
            <strong>Website analytics and connector logs are separate.</strong> The open-source connector supports optional operator-controlled usage logging, disabled by default. When enabled, it records tool names, outcomes, duration and, in multi-user mode, user identity, without argument values, search text or library content. Those logs stay on the connector host. Hosted operational logging is described below.
          </p>
        </Sec>
      )}

      <Sec h="The hosted tier: what we store">
        <p>If you subscribe to the hosted connector, we store only what’s required to operate it:</p>
        <ul>
          <li><strong>Your Zotero API key / login</strong>, used solely to access <em>your</em> library on your behalf. It is <strong>encrypted at rest (AES-256-GCM)</strong> and transmitted over TLS.</li>
          <li><strong>Your account email and subscription status</strong>, to provision and maintain access (managed via Polar; see Payments).</li>
          <li><strong>Search indexes and caches</strong>, which can contain metadata, notes, extracted passages and embeddings derived from the library you ask to index. These are stored on the connector host and scoped per authenticated user. Retrieved content is returned to your chosen AI service. To make search by meaning work, the titles, abstracts, creators, tags, notes and annotation text of the items being indexed, and the text of your search queries, are sent to OpenAI&rsquo;s embeddings API, which returns the numeric vectors we store. If you ask for a full-text build, the first 40,000 characters of each item&rsquo;s extracted PDF text (about 13 pages) are sent the same way; without one, the body text of your PDFs is not sent.</li>
          <li><strong>Operational logs</strong> with secrets redacted, kept for reliability and abuse prevention and deleted within 30 days.</li>
        </ul>
        <p>
          We act as a <strong>data processor</strong> for your library data; you remain in control
          of it. We access and process the library content needed to answer your requests and build the requested indexes. We do not sell your library or use it to train models. Access stays scoped to libraries your Zotero permissions allow. Your chosen AI service has its own data-handling terms.
        </p>
        <p>
          We process your account email, subscription status, and encrypted Zotero key because they are
          necessary to provide the subscription you signed up for (<strong>Article 6(1)(b) GDPR</strong>,
          performance of our contract with you). We keep short-term operational logs on the basis of our
          legitimate interest in keeping the service reliable and preventing abuse (Article 6(1)(f) GDPR).
        </p>
      </Sec>

      <Sec h="Payments">
        <p>
          Checkout and billing are handled by <a href="https://polar.sh" target="_blank" rel="noreferrer">Polar</a> as
          the merchant of record. We never see your card details. Polar processes your payment data
          under its own privacy policy.
        </p>
      </Sec>

      <Sec h="Sub-processors">
        <ul>
          <li><strong>Polar</strong>: checkout, subscriptions, and licensing.</li>
          <li><strong>Google Cloud (Google LLC)</strong>: hosts the hosted connector instance; see <em>International transfers</em> below.</li>
          <li><strong>OpenAI (OpenAI, L.L.C.)</strong>: computes the embeddings behind search by meaning on the hosted connector, from the item text and search queries described above. OpenAI processes this in the United States under its <a href="https://openai.com/policies/" target="_blank" rel="noreferrer">API terms and data policies</a>. Self-hosted and local installs do not use it unless you configure it yourself.</li>
          {analyticsEnabled && (
            <li><strong>Umami Software, Inc.</strong>: cookieless website analytics for zoteus.com, with analytics data stored in the EU (Germany) region.</li>
          )}
          <li><strong>Your own Zotero account</strong>: the source of the library data you ask us to access.</li>
        </ul>
      </Sec>

      <Sec h="International transfers">
        <p>
          The hosted connector currently runs on Google Cloud infrastructure located in the <strong>United
          States</strong> (region us-central1). This means that if you use the hosted tier, your encrypted
          Zotero API key and account email are transferred to and stored in the US. We rely on Google Cloud’s
          Standard Contractual Clauses (and, where applicable, the EU–US Data Privacy Framework) as the
          safeguard for this transfer under Articles 44–46 GDPR. No EU hosting option is promised here. If you <strong>self-host</strong>, assess where your server, Zotero account, chosen AI service and any external embedding provider process data; self-hosting does not by itself eliminate international transfers.
        </p>
        {analyticsEnabled && (
          <p>
            Website analytics data is stored in Umami Cloud’s EU (Germany) region and is not transferred outside
            the EEA. The tracker script itself is delivered over a global CDN, which means your browser requests
            one small JavaScript file from a server near you.
          </p>
        )}
      </Sec>

      <Sec h="Retention & deletion">
        <p>
          We keep your encrypted key only while your subscription is active. Revoke the key in Zotero
          at any time to cut off access immediately, cancel to stop renewal, or email us to delete your
          stored data outright. On cancellation we delete stored credentials within 30 days.
        </p>
      </Sec>

      <Sec h="Your rights">
        <p>
          Where the GDPR applies, you can request access, correction, deletion, portability, or restriction
          of your data, and object to processing based on our legitimate interest. Contact{' '}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a> and we’ll respond promptly. You also have the
          right to lodge a complaint with your data protection authority; in Belgium, the{' '}
          <a href="https://www.gegevensbeschermingsautoriteit.be" target="_blank" rel="noreferrer">
            Gegevensbeschermingsautoriteit / Autorité de protection des données
          </a>.
        </p>
      </Sec>

      <Sec h="Security">
        <p>
          Credentials are encrypted at rest, traffic is served over HTTPS, and access is scoped to your
          own library. No system is perfectly secure, but we keep the stored surface area deliberately
          small.
        </p>
      </Sec>

      <Sec h="Contact">
        <p>
          The data controller for the hosted tier is <strong>Oscar Devos</strong>, operating Zoteus from
          Belgium. You can reach the controller at <a href={`mailto:${contactEmail}`}>{contactEmail}</a> for
          any privacy question or data request. Not affiliated with or endorsed by the Corporation for Digital
          Scholarship / Zotero.
        </p>
      </Sec>
    </LegalPage>
  );
}
