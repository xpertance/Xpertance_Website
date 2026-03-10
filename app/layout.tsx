import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Xpertance | Smart Business & ERP Management Solutions',
  description:
    'Xpertance provides intelligent ERP and management software for education, hospitality, retail, and service businesses. Simplify operations, boost productivity, and scale faster.',
};
//sample change
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}