import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ScrollToTop } from '@/components/shared/scroll-to-top'
import './globals.css'
import { Metadata } from 'next'
import { Inter, Schibsted_Grotesk } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const schibstedGrotesk = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted' })

export const metadata: Metadata = {
  title: 'NWRFHP - Quality Healthcare for North West Region',
  description: 'Promoting sustainable access to essential medicines and quality health services across the North West Region of Cameroon.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nwrfundforhealth.org'),
}

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${schibstedGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ScrollToTop />
        <Header />
        <main className="min-h-screen pt-16 lg:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
