import type { Metadata } from 'next';
import { APP_NAME } from '@test/shared';
import './globals.css';

export const metadata: Metadata = {
  title: APP_NAME,
  description: 'Upload and parse PRD documents to define product scope.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
