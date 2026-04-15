import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Raman Gupta | React Native Developer',
  description: 'React Native Developer with 3.5+ years of experience building scalable mobile and web applications.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
