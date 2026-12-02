import type { Metadata } from 'next';
import { Lexend, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from './components/navBar';
import Footer from './components/footer';

const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nisha Raju - Software Engineer',
  description:
    'Software Engineer with 3+ years building web and mobile products with React, React Native, Next.js and TypeScript — plus AI integrations across healthcare, social, and fintech domains.',
  keywords: [
    'Nisha Raju',
    'Software Engineer',
    'React',
    'React Native',
    'Next.js',
    'Expo',
    'TypeScript',
    'AI Integration',
    'Portfolio',
  ],
  openGraph: {
    title: 'Nisha Raju - Software Engineer',
    description:
      'Software Engineer with 3+ years building web and mobile products with React, React Native, Next.js and TypeScript — plus AI integrations across healthcare, social, and fintech domains.',
    type: 'website',
    images: [
      {
        url: '/images/nisha.jpeg',
        width: 1086,
        height: 1448,
        alt: 'Nisha Raju — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nisha Raju - Software Engineer',
    description:
      'Software Engineer with 3+ years building web and mobile products with React, React Native, Next.js and TypeScript — plus AI integrations across healthcare, social, and fintech domains.',
    images: ['/images/nisha.jpeg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${lexend.variable} ${jetbrains.variable} font-body bg-background text-on-background antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
