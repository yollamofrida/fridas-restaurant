import type React from "react"
import type { Metadata } from "next/dist/lib/metadata/types/metadata-interface"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Fridas Mexican Restaurant - Authentic Mexican Cuisine",
  description: "Experience the authentic taste of Mexico at Fridas Mexican Restaurant. Located in Thackerville, OK, we serve traditional Mexican dishes made with fresh ingredients and family recipes.",
  keywords: "Mexican restaurant, authentic Mexican food, Thackerville OK, Mexican cuisine, family restaurant, Mexican bar, traditional Mexican dishes",
  authors: [{ name: "Fridas Mexican Restaurant" }],
  creator: "Fridas Mexican Restaurant",
  publisher: "Fridas Mexican Restaurant",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://fridasmexican.com',
    title: 'Fridas Mexican Restaurant - Authentic Mexican Cuisine',
    description: 'Discover the true flavors of Mexico at Fridas Mexican Restaurant. We offer a vibrant dining experience with traditional dishes and warm hospitality.',
    siteName: 'Fridas Mexican Restaurant',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fridas Mexican Restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fridas Mexican Restaurant - Authentic Mexican Cuisine',
    description: 'Discover the true flavors of Mexico at Fridas Mexican Restaurant. We offer a vibrant dining experience with traditional dishes and warm hospitality.',
    images: ['/og-image.jpg'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" style={{ backgroundColor: '#0A0A0A' }}>
      <body className={`${inter.className} bg-black`}>
        <ThemeProvider>
          <Header />
          <main className="pt-10 md:pt-40">{children}</main>
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
