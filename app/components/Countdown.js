"use client"

import FlipClockCountdown from "@leenguyen/react-flip-clock-countdown"
import "@leenguyen/react-flip-clock-countdown/dist/index.css"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

const Countdown = ({ to }) => {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen flex flex-col font-k2d items-center justify-center gap-4 p-4">
      <img src="/heroic-camp.png" width={160} />
      <div className="flex flex-col text-center">
        <h1 className="text-xl font-bold">HEROIC CAMP</h1>
        <p>Gugusdepan 18.119 & 18.120</p>
        <p>SMPN 3 Rancah</p>
      </div>
      <p>Dibuka dalam</p>
      {mounted && (
        <div className="sm:scale-100 scale-75">
          <FlipClockCountdown
            to={to}
            labels={["Hari", "Jam", "Menit", "Detik"]}
            onComplete={() => router.refresh()}
          />
        </div>
      )}
    </div>
  )
}

export { Countdown }
