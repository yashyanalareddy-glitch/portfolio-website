import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Yashwanth Reddy Yanala - Full Stack Software Engineer',
  description: 'Full stack software engineer with 3+ years experience designing scalable SaaS applications using Java, React, Spring Boot, and AWS.',
  keywords: 'software engineer, full stack developer, React, Next.js, TypeScript, portfolio',
  authors: [{ name: 'Yashwanth Reddy' }],
  creator: 'Yashwanth Reddy',
  metadataBase: new URL('https://portfolio-website-n7pvp9oqo-yashyanalareddy-glitchs-projects.vercel.app'),
  openGraph: {
    title: 'Yashwanth Reddy - Software Engineer',
    description: 'Modern portfolio showcasing software engineering skills and projects',
    url: 'https://yashwanth-reddy.dev',
    siteName: 'Yashwanth Reddy Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Yashwanth Reddy - Software Engineer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yashwanth Reddy - Software Engineer',
    description: 'Modern portfolio showcasing software engineering skills and projects',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>{children}</body>
    </html>
  )
}