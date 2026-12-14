import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { SplashScreen } from '@/components/splash-screen'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'Omkar Electricals | Electrical Contractors in Maharashtra',
  description: 'Reliable residential, commercial, industrial and government electrical contracting services across Maharashtra since 2001.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#171727',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${geist.variable} font-sans light`} style={{ colorScheme: 'light' }}>
      <body className="font-sans antialiased">
        {children}
        <SplashScreen />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
