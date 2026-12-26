import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Sora } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://quixor.nl'),
  title: {
    default: 'Quixor | Digital Agency uit Nederland',
    template: '%s | Quixor',
  },
  description:
    'Quixor is een Nederlands digital agency dat mkb-bedrijven helpt groeien met professionele websites, webshops, maatwerksoftware, webapplicaties, hosting en SEO.',
  keywords: [
    'digital agency',
    'website laten maken',
    'webshop laten maken',
    'maatwerk software',
    'webapplicatie',
    'SEO optimalisatie',
    'hosting',
    'Nederland',
    'mkb',
  ],
  openGraph: {
    title: 'Quixor | Digital Agency uit Nederland',
    description:
      'Professionele websites, webshops, maatwerksoftware en webapplicaties voor het mkb. Meer klanten, meer omzet.',
    type: 'website',
    locale: 'nl_NL',
    siteName: 'Quixor',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#02224f',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${sora.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
