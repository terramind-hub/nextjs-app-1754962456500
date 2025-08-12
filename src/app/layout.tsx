import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Finance Dashboard - Neobrutalist Style',
  description: 'A bold, high-contrast finance dashboard with account balances, spending charts, and budget tracking',
  keywords: ['finance', 'dashboard', 'budget', 'investment', 'expenses', 'neobrutalism'],
  authors: [{ name: 'Terramind' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#000000',
  openGraph: {
    title: 'Finance Dashboard - Neobrutalist Style',
    description: 'A bold, high-contrast finance dashboard with account balances, spending charts, and budget tracking',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Finance Dashboard - Neobrutalist Style',
    description: 'A bold, high-contrast finance dashboard with account balances, spending charts, and budget tracking',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-white text-black antialiased`}>
        <div className="min-h-full">
          {children}
        </div>
      </body>
    </html>
  )
}