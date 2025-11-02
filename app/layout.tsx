import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hello',
  description: 'Minimal Next.js app deployed to Vercel',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
