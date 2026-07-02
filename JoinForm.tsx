import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ESCAPE | Join The Escape',
  description: 'The next escape is coming.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
