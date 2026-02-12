import type { Metadata } from 'next'
import { Toaster } from "@/components/ui/sonner"
import "./globals.css";
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { getProfile } from '@/lib/actions';

export const metadata: Metadata = {
  title: 'Babji Srinivasan',
  description: 'Personal Portfolio of Prof. Babji Srinivasan'
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const profileData = await getProfile();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`font-poppins antialiased flex flex-col`}
      >
        <Navbar />
        <div className='flex flex-col justify-center items-center p-4 md:p-6 lg:p-8'>
          {children}
        </div>
        <Footer profileData={profileData} />
        <Toaster />

      </body>

    </html>
  )
}
