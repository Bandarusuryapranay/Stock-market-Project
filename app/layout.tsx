import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "StockTrader Pro - Your Gateway to Smart Trading",
  description: "Track real-time stock prices, analyze market trends, and make informed investment decisions.",
    generator: 'v0.app'
}

const errorHandlerScript = `
  (function() {
    // Suppress unhandled promise rejections from browser extensions like MetaMask
    window.addEventListener('unhandledrejection', function(event) {
      if (event.reason && typeof event.reason === 'string') {
        if (event.reason.includes('MetaMask') || event.reason.includes('ethereum')) {
          // Silently handle wallet extension errors
          event.preventDefault();
        }
      }
    });
  })();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: errorHandlerScript }} />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
