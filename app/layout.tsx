import type { Metadata } from 'next'
import { Inter, Space_Grotesk, } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ['latin'] })
const spaceGotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ["300", "400", "500", "600", "700"]
})

export const metadata: Metadata = {
  title: 'Price Tracker',
  description: ' build a Next.js 13 eCommerce price tracker within data scraping, cron jobs, sending emails, deployment, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <main className='max-w-10xl mx-auto'>
          <Navbar />
          {children}
          <Analytics />
        </main>
      </body>
    </html>
  )
}
