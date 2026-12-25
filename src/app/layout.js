import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Sudhakar Bhaskar | Software Engineer',
  description: 'Software engineer and backend developer building APIs, HRMS, inventory, marketplace, and booking platforms.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
