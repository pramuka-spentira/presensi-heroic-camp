import { Geist, Geist_Mono, K2D } from "next/font/google"
import "./globals.css"
import { Suspense } from "react"
import { sudahDibuka } from "@/libs/schedule"
import { Countdown } from "./components/Countdown"
import { Toaster } from "react-hot-toast"
import { Gate } from "./components/Gate"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const k2d = K2D({
  variable: "--font-k2d",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata = {
  title: "Presensi Heroic Camp",
  description: "Presensi Kegiatan Kemah Pramuka - Heroic Camp",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${k2d.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster position="top-center" />
        <Suspense fallback={"Memuat..."}>
          <Gate>{children}</Gate>
        </Suspense>
      </body>
    </html>
  )
}
