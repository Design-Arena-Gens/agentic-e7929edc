import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'حلو ومالح - مطعم',
  description: 'من كل طعم لقمة',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
