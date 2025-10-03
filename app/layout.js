import './globals.css'
import ThemeProvider from '../components/ThemeProvider'
import { LanguageProvider } from '../contexts/LanguageContext'

export const metadata = {
  title: 'Hatem Travel - Your Gateway to the World | Best Travel Agency',
  description: 'Professional travel agency offering unforgettable journeys, customized tours, and exclusive travel packages worldwide. Book your dream vacation with Hatem Travel today!',
  keywords: 'travel agency, vacation packages, flight booking, hotel reservations, tour packages, Dubai tours, Paris travel, Maldives holidays, international travel',
  authors: [{ name: 'Hatem Travel' }],
  openGraph: {
    title: 'Hatem Travel - Your Gateway to the World',
    description: 'Professional travel agency offering unforgettable journeys and customized tours worldwide',
    url: 'https://hatemtravel.com',
    siteName: 'Hatem Travel',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Hatem Travel - Dream Destinations',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hatem Travel - Your Gateway to the World',
    description: 'Professional travel agency offering unforgettable journeys and customized tours worldwide',
    images: ['https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=630&fit=crop'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
