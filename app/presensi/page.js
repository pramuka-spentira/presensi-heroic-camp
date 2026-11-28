"use client"

import toast from "react-hot-toast"
import { ScannerCustom } from "../components/ScannerCustom"
import { useEffect, useState } from "react"
import { presensi } from "../action/presensi"
import { rekomendasiSesi, SESI_PRESENSI } from "@/libs/sesi-presensi"
import { useRouter } from "next/navigation"

const Page = () => {
  const [isPaused, setIsPaused] = useState(false)
  const [ket, setKet] = useState("")
  const [sesi, setSesi] = useState(SESI_PRESENSI[0].code)
  const router = useRouter()

  if (!sesi) return toast.error("Sesi belum dipilih")

  useEffect(() => {
    const saved = localStorage.getItem("sesi")
    const initial = saved ?? rekomendasiSesi()
    setSesi(initial)
  }, [])

  const handleChangeSesi = (e) => {
    setSesi(e.target.value)
    localStorage.setItem("sesi", e.target.value)
  }

  const label = SESI_PRESENSI.find((s) => s.code === sesi)?.label

  const handleScan = async (qrCode) => {
    setIsPaused(true)
    setKet("berhasil")
    try {
      const res = await presensi({ qrCode, kode_sesi: sesi })
      if (res.status === "duplikat") {
        toast(`${res.nama} sudah tercatat hadir pada ${label}`, {
          icon: "⚠️",
          id: "presensi",
        })
      }
      if (res.status === "belum_terdaftar") {
        toast.error(`Belum terdaftar sebagai peserta/panitia`)
      }
      if (res.status === "tercatat") {
        toast.success(`${res.nama} berhasil presensi pada ${label}`)
      }
    } catch (err) {
      console.error(err)
      toast.error("Terjadi kendala, hubungi Administrator", { id: "presensi" })
    } finally {
      setIsPaused(false)
      setKet(null)
    }
  }

  return (
    <div className="flex flex-col font-k2d items-center p-4 space-y-3">
      <div className="flex flex-col text-center">
        <h1 className="font-extrabold">HEROIC CAMP</h1>
        <h2>Gugusdepan 18.119 & 18.120</h2>
        <h3>SMP Negeri 3 Rancah</h3>
      </div>
      <h1 className="text-xl font-bold">PRESENSI</h1>
      <div className="flex flex-col mx-auto w-full space-y-4 max-w-sm">
        <select
          value={sesi}
          onChange={handleChangeSesi}
          className="w-full p-2 px-4 rounded-xl bg-indigo-600 font-bold text-white"
        >
          {SESI_PRESENSI.map((s) => (
            <option key={s.code} value={s.code}>
              {s.label}
            </option>
          ))}
        </select>

        <ScannerCustom result={handleScan} ket={ket} paused={isPaused} />
      </div>
      <button
        className="p-2 px-4 rounded-sm bg-blue-500 text-white"
        onClick={() => setIsPaused(false)}
      >
        Scan Lagi
      </button>
      <button
        className="p-2 px-3 bg-neutral-500 text-white rounded-sm cursor-pointer"
        onClick={() => router.push("/")}
      >
        Ke Halaman Utama
      </button>
    </div>
  )
}

export default Page
