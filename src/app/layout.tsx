import type { Metadata } from 'next'
import React from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Accessible Location Finder - UTSC Area',
  description: 'Find nearby locations with real-time busy status - designed for accessibility and ease of use',
  keywords: ['accessible', 'location finder', 'UTSC', 'Scarborough', 'maps', 'neurodivergent friendly'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#4F46E5" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}