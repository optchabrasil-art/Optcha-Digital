import type {Metadata} from 'next';
import { Bebas_Neue, DM_Sans } from 'next/font/google';
import './globals.css'; // Global styles

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
});

export const metadata: Metadata = {
  title: 'ALGENIX | Digital Agency',
  description: 'Creative agency for digital integration, branding & UX',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="font-dm bg-[#0A0A0A] text-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
