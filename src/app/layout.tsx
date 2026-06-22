import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgentFlow AI - Enterprise SaaS Platform',
  description:
    'Production-ready enterprise platform for creating, managing, deploying, and monetizing AI agents for business automation.',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
