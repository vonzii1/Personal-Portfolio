import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import AppWrapper from '../components/AppWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Vonne - Full Stack Developer',
  description: 'Personal portfolio website',
  icons: {
    icon: [
      { url: '/logo-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/logo-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background relative overflow-x-hidden`}>
        {/* Top Blob */}
        <div className="fixed -top-32 -right-32 w-96 h-96 rounded-full bg-gradient-to-br from-green-400/20 via-purple-500/20 to-yellow-400/20 blur-3xl pointer-events-none -z-10" />
        
        {/* Main Content */}
        <AppWrapper>{children}</AppWrapper>
        
        {/* Bottom Blob */}
        <div className="fixed -bottom-48 -left-32 w-[40rem] h-96 rounded-full bg-gradient-to-tr from-green-400/20 via-purple-500/20 to-yellow-400/20 blur-3xl pointer-events-none -z-10" />
      </body>
    </html>
  );
}
