"use client"
import { Scanner } from "@yudiel/react-qr-scanner"
import { useState } from "react"

const ScannerCustom = ({ result, ket, paused = false }) => {
  const handleScan = (detectedCode) => {
    if (detectedCode && detectedCode.length > 0 && result) {
      const res = detectedCode[0].rawValue
        .replace("/\/+$/", "")
        .split("/")
        .pop()
      result(res)
    }
  }

  const sudut = ket === "berhasil" ? "border-emerald-800" : "border-red-800"

  return (
    <div className="mx-auto w-full max-w-sm space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
        <Scanner
          onScan={handleScan}
          components={{ finder: false }}
          formats={["qr_code"]}
          onError={(err) => console.error("Kamera Error", err)}
          paused={paused}
          scanDelay={300}
          styles={{ container: { width: "100%", height: "100%" } }}
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-3/5 w-3/5 rounded-xl shadow-[0_0_0_9999px_rgba(0,0,0,0.55)]">
            <span
              className={`absolute left-0 top-0 h-8 w-8 rounded-tl-xl border-l-4 border-t-4 ${sudut}`}
            />
            <span
              className={`absolute right-0 top-0 h-8 w-8 rounded-tr-xl border-r-4 border-t-4 ${sudut}`}
            />
            <span
              className={`absolute left-0 bottom-0 h-8 w-8 rounded-bl-xl border-l-4 border-b-4 ${sudut}`}
            />
            <span
              className={`absolute right-0 bottom-0 h-8 w-8 rounded-br-xl border-r-4 border-b-4 ${sudut}`}
            />
            {!paused && (
              <span className="scan-line absolute inset-x-2 h-0.5 rounded bg-emerald-400/90 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]"></span>
            )}
          </div>
          <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-white/80">
            Arahkan QR-Code ke kamera.
          </p>
        </div>
      </div>
    </div>
  )
}

export { ScannerCustom }
