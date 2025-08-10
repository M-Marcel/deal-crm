import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: {
    default: 'Deals CRM - Kanban Board',
    template: '%s | Deals CRM'
  },
  description: 'Modern CRM with Kanban-style deal tracking, drag and drop functionality, and beautiful animations built with Next.js 14, TypeScript, and Tailwind CSS.',
  keywords: [
    'CRM',
    'Kanban',
    'Sales Pipeline',
    'Deal Tracking',
    'TypeScript',
    'Next.js',
    'Turbopack'
  ],
  authors: [{ name: 'Your Company' }],
  creator: 'Your Company',
  publisher: 'Your Company',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}