import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NamaAnda | Frontend Developer',
  description: 'Portofolio profesional dari seorang Frontend Developer yang bersemangat membangun aplikasi web modern',
  keywords: 'frontend, developer, react, next.js, typescript, tailwind css',
  authors: [{ name: 'NamaAnda' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
