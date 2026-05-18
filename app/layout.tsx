import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DecodeArena — Competitive Event Platform',
  description: 'Self-hosted puzzle hunt and CTF competition platform. Real-time leaderboards, multi-trail scoring, admin controls.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
