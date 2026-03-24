import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Avenn - Health Solutions',
  description: 'Smart and simple health solutions tailored by doctors.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAF8] text-zinc-900`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
