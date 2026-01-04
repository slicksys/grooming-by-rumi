import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'Rumiko Lane | Certified Pet Stylist | Premium Dog Grooming',
  description: 'Luxury dog grooming services by Rumiko Lane, Certified Pet Stylist. Trained at Merryfield Academy under USA Dog Grooming Champions. Serving Buford & Alpharetta, Georgia.',
  keywords: 'dog grooming, pet stylist, Buford GA, Alpharetta GA, luxury dog grooming, breed-specific grooming, show cuts',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Rumiko Lane | Certified Pet Stylist',
    description: 'Luxury dog grooming services in Buford & Alpharetta, Georgia',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
