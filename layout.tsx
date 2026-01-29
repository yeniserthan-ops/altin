import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AltınBilgi - Canlı Altın Fiyatları, Gram Altın, Çeyrek Altın',
  description: 'Türkiye\'nin en güncel altın fiyatları platformu. Canlı gram altın, çeyrek altın, döviz kurları ve piyasa verileri.',
  keywords: 'altın fiyatları, gram altın, çeyrek altın, döviz kurları, canlı altın fiyatları',
  openGraph: {
    title: 'AltınBilgi - Canlı Altın Fiyatları',
    description: 'Anlık altın ve döviz fiyatları takibi',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
