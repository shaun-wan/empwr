import Footer from '@/components/Footer'
import Header from '@/components/Header'
import clsx from 'clsx'
import type { Metadata } from 'next'
import { Rethink_Sans } from 'next/font/google'
import './globals.css'

const rethinkSans = Rethink_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
})
export const metadata: Metadata = {
  title: 'Empwr',
  description:
    'Empwr is a platform that helps brands earn relevance by building social culture with creators',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={clsx(rethinkSans.className, 'antialiased')}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
