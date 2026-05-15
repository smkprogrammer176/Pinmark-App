import type { Metadata } from 'next'

import {
  Geist,
  Geist_Mono,
} from 'next/font/google'

import { ClerkProvider } from '@clerk/nextjs'

import { Toaster } from 'sonner'

import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Pinmark',
  description:
    'AI-powered bookmark manager',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          {children}

          <Toaster
            richColors
            position="top-right"
          />
        </ClerkProvider>
      </body>
    </html>
  )
}