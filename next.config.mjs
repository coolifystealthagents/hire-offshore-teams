const articleRedirects = [
  {
    "source": "/blog/hireoffshoreteams-map-the-offshore-operations-team-decision-to-one-accountable-owner-2026-11-03",
    "destination": "/blog/hireoffshoreteams-map-the-offshore-operations-team-decision-to-one-accountable-owner",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-write-the-offshore-customer-support-team-intake-note-that-survives-a-later-review-2026-11-03",
    "destination": "/blog/hireoffshoreteams-write-the-offshore-customer-support-team-intake-note-that-survives-a-later-review",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-cut-rework-at-the-offshore-sales-support-team-handoff-with-a-two-field-check-2026-11-03",
    "destination": "/blog/hireoffshoreteams-cut-rework-at-the-offshore-sales-support-team-handoff-with-a-two-field-check",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-resolve-a-conflicting-offshore-finance-administration-team-record-without-erasing-history-2026-11-03",
    "destination": "/blog/hireoffshoreteams-resolve-a-conflicting-offshore-finance-administration-team-record-without-erasing-history",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-sample-offshore-executive-support-team-quality-weekly-not-only-volume-2026-11-03",
    "destination": "/blog/hireoffshoreteams-sample-offshore-executive-support-team-quality-weekly-not-only-volume",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-build-an-exception-code-list-the-offshore-back-office-team-team-will-use-2026-11-03",
    "destination": "/blog/hireoffshoreteams-build-an-exception-code-list-the-offshore-back-office-team-team-will-use",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-keep-offshore-operations-team-queue-evidence-durable-when-the-systems-change-2026-11-03",
    "destination": "/blog/hireoffshoreteams-keep-offshore-operations-team-queue-evidence-durable-when-the-systems-change",
    "permanent": true
  },
  {
    "source": "/blog/hireoffshoreteams-prepare-offshore-customer-support-team-queue-work-for-month-end-without-a-scramble-2026-11-03",
    "destination": "/blog/hireoffshoreteams-prepare-offshore-customer-support-team-queue-work-for-month-end-without-a-scramble",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-how-complete-is-the-evidence-in-the-offshore-operations-team-record-2026-11-03",
    "destination": "/research/hireoffshoreteams-how-complete-is-the-evidence-in-the-offshore-operations-team-record",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-where-does-delay-accumulate-in-the-offshore-customer-support-team-handoff-2026-11-03",
    "destination": "/research/hireoffshoreteams-where-does-delay-accumulate-in-the-offshore-customer-support-team-handoff",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-how-old-are-the-exceptions-in-the-offshore-sales-support-team-queue-2026-11-03",
    "destination": "/research/hireoffshoreteams-how-old-are-the-exceptions-in-the-offshore-sales-support-team-queue",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-what-happens-to-offshore-finance-administration-team-coverage-when-the-owner-is-away-2026-11-03",
    "destination": "/research/hireoffshoreteams-what-happens-to-offshore-finance-administration-team-coverage-when-the-owner-is-away",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-can-the-offshore-executive-support-team-report-be-reproduced-from-its-sources-2026-11-03",
    "destination": "/research/hireoffshoreteams-can-the-offshore-executive-support-team-report-be-reproduced-from-its-sources",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-how-reproducible-is-the-offshore-back-office-team-report-from-its-source-extracts-2026-11-03",
    "destination": "/research/hireoffshoreteams-how-reproducible-is-the-offshore-back-office-team-report-from-its-source-extracts",
    "permanent": true
  },
  {
    "source": "/research/hireoffshoreteams-how-many-offshore-operations-team-queue-exceptions-lack-a-reversible-record-2026-11-03",
    "destination": "/research/hireoffshoreteams-how-many-offshore-operations-team-queue-exceptions-lack-a-reversible-record",
    "permanent": true
  }
];

/** @type {import('next').NextConfig} */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "script-src https://databull.stealthagents.us 'self' 'unsafe-inline' https://acrtracking.stealthagents.us https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src https://databull.stealthagents.us 'self' https://acrtracking.stealthagents.us https://cloudflareinsights.com",
  "frame-src https://go.oncehub.com https://*.oncehub.com",
  "upgrade-insecure-requests"
].join('; ');
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' }
];
const nextConfig = { async redirects() { return articleRedirects; },
  output: 'standalone',
  images: { unoptimized: true, formats: ['image/avif', 'image/webp'] },
  async headers() { return [{ source: '/(.*)', headers: securityHeaders }]; }
};
export default nextConfig;
