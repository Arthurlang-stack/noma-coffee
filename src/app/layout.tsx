import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './globals.css'

const title = 'NOMA COFFEE — Cafeterias especiais e torrefação própria'
const description = 'Conheça as quatro casas da rede conceitual NOMA COFFEE, a torrefação própria e a linha de cafés especiais de cinco origens brasileiras.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title,
  description,
  applicationName: 'NOMA COFFEE',
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'NOMA COFFEE', title, description },
  twitter: { card: 'summary_large_image', title, description },
}

export const viewport: Viewport = { themeColor: '#201710' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
