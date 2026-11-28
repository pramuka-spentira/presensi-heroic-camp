"use client"

import { useState } from "react"
import { ScannerCustom } from "../components/ScannerCustom"
import { InputCustom } from "../components/InputCustom"
import toast from "react-hot-toast"
import { registrasi } from "../action/presensi"
import { useRouter } from "next/navigation"

const Page = () => {
  const [isPaused, setIsPaused] = useState(false)
  const [kodeQR, setKodeQR] = useState("")
  const [data, setData] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [ket, setKet] = useState("")
  const router = useRouter()

  const handleScan = async (result) => {
    setKodeQR(result)
    setIsPaused(true)
    setIsLoading(true)
    setKet("berhasil")
    try {
      const apiUrl = `/api/pramuka/${result}`
      const req = await fetch(apiUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      })
      const res = await req.json()
      setData(res.data)
      setIsLoading(false)
    } catch (err) {
      console.error(err)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const nta = data.get("nta")
    const nama = data.get("nama")
    const qrCode = data.get("qr_code")
    const role = data.get("role")
    try {
      const res = await registrasi({ nta, nama, qrCode, role })
      if (res.status === "terdaftar") {
        toast.success(`${res.nama} berhasil didaftarkan`, { id: "registrasi" })
      } else if (res.status === "sudah_terdaftar") {
        toast(`${res.nama} sudah terdaftar`, {
          id: "registrasi",
          icon: "ℹ️",
        })
      }
    } catch {
      toast.error("Registrasi gagal, coba lagi.")
    } finally {
      setIsPaused(false)
      setData("")
      setKodeQR("")
      setIsLoading(false)
      setKet(null)
    }
  }

  return (
    <div className="flex flex-col gap-5 justify-center items-center p-5 font-k2d">
      <div className="text-center">
        <h2 className="font-bold">HEROIC CAMP</h2>
        <h3 className="text-sm">Gugusdepan 18.119 & 18.120</h3>
        <h3 className="text-sm">SMPN 3 Rancah</h3>
        <br></br>
        <h1 className="text-xl font-bold">Registrasi Peserta</h1>
      </div>
      {!kodeQR ? (
        <ScannerCustom result={handleScan} ket={ket} paused={isPaused} />
      ) : isLoading ? (
        "Memuat..."
      ) : (
        <>
          <img src={data?.picture ?? null} width={100} className="rounded-xl" />
          <form className="flex flex-col gap-2" onSubmit={handleRegister}>
            <InputCustom
              id="qr_code"
              name="qr_code"
              title="Kode QR"
              type="text"
              value={kodeQR ?? ""}
              placeholder="Kode QR"
              readOnly
            />
            <InputCustom
              id="nama"
              name="nama"
              title="Nama Lengkap"
              type="text"
              value={data?.nama ?? ""}
              placeholder="Nama Lengkap"
              readOnly
            />
            <InputCustom
              id="nta"
              name="nta"
              title="NTA"
              type="text"
              value={data?.nta ?? ""}
              placeholder="Nomor Tanda Anggota"
              readOnly
            />

            <select
              id="role"
              name="role"
              className="focus:outline-none p-2 px-3 border rounded-sm"
            >
              <option value={1}>Peserta</option>
              <option value={2}>Panitia</option>
            </select>

            <button
              type="submit"
              className={`p-2 px-3 text-center bg-blue-600 rounded-sm text-white ${isLoading ? "disabeled" : ""}`}
            >
              {isLoading ? "Mendaftarkan..." : "Daftar"}
            </button>
          </form>
        </>
      )}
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
