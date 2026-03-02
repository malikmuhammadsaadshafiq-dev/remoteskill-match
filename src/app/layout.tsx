import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'RemoteSkill Match | Stop Scrolling, Start Earning Remote',
  description: 'Career changers aged 25-45: Escape analysis paralysis. Our wizard analyzes your transferable skills (teaching, retail, nursing, admin) and matches you with exactly 3 viable remote jobs + vetted platforms + 30-day roadmap. Zero experience required.',
  keywords: ['remote work', 'career change', 'transferable skills', 'work from home', 'entry level remote jobs', 'former teacher remote', 'retail to remote', 'remote jobs no experience'],
  authors: [{ name: 'RemoteSkill Match' }],
  openGraph: {
    title: 'RemoteSkill Match - Your 3 Perfect Remote Jobs Await',
    description: 'Join 50,000+ career changers who stopped infinite job board scrolling. Get your personalized 3-job match + application roadmap in 2 minutes.',
    type: 'website',
    locale: 'en_US',
    siteName: 'RemoteSkill Match',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RemoteSkill Match',
    description: 'Former teachers, retail workers, nurses: Find your first remote role without starting from zero.',
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL('https://remoteskillmatch.com'),
  themeColor: '#EA580C',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} scroll-smooth`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${poppins.className} font-sans antialiased bg-slate-50 text-slate-900 selection:bg-orange-100 selection:text-orange-900`}>
        {children}
      </body>
    </html>
  )
}