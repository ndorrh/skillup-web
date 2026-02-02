import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Skillup Academy | Master AI, Web Dev & Modern Tech',
  description: 'Join Skillup Academy to learn practical tech skills. From zero to project-ready in AI, Web Development, and Digital Skills. Enrol today to fast-track your career.',
  keywords: ['Skillup Academy', 'Web Development', 'AI Training', 'Coding Bootcamp', 'Next.js', 'Cameroon Tech', 'Online Courses'],
  authors: [{ name: 'Skillup Academy' }],
  creator: 'Skillup Academy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://skillup-academy.com',
    title: 'Skillup Academy | Future-Ready Tech Skills',
    description: 'Master the skills of tomorrow, today. Practical, project-based learning in Web Dev, AI, and Design.',
    siteName: 'Skillup Academy',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Skillup Academy Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skillup Academy | Master AI & Web Dev',
    description: 'Project-based tech training for the next generation of innovators.',
    images: ['/og-image.jpg'],
    creator: '@skillupacademy',
  },
  icons: {
    icon: '/icon.svg',
  },
  metadataBase: new URL('https://skillup-academy.com'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
