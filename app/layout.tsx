import type { Metadata } from 'next'
import { Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/sonner"
import "./globals.css";
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
const poppins = Poppins({ weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Babji Srinivasan',
  description: 'Personal Portfolio of Prof. Babji Srinivasan'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased flex flex-col`}
      >
        <Navbar />
        <div className='flex flex-col justify-center items-center p-4 md:p-6 lg:p-8'>
          {children}
        </div>
        <Footer />
        <Toaster />

      </body>

    </html>
  )
}
