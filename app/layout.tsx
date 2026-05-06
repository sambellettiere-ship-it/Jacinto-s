import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: "Jacinto's Lawn Fresh Cuts | Champaign-Urbana Lawn Care",
  description: "Expert lawn care and general services serving the Champaign-Urbana area. Open Mon-Sat 7 AM - 5 PM.",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${playfair.variable}`}>
      <body className="font-sans text-[#2D3436] bg-[#FAF9F6] antialiased selection:bg-[#E8EDE7] selection:text-[#3A5A40]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
