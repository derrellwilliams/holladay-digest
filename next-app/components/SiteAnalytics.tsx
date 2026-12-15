'use client';

import { Analytics } from '@vercel/analytics/next';

// Unsubscribe URLs carry the subscriber's contact id, so those pages aren't tracked
export default function SiteAnalytics() {
  return <Analytics beforeSend={event => (new URL(event.url).pathname.startsWith('/unsubscribe') ? null : event)} />;
}
