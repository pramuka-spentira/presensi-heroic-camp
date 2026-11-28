"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useTransition } from "react"

const RoleFilter = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTrantition] = useTransition()

  const handleChange = (e) => {
    const params = new URLSearchParams(searchParams)
    if (e.target.value) {
      params.set("role", e.target.value)
    } else {
      params.delete("role")
    }
    startTrantition(() => {
      router.replace(`${pathname}?${params.toString()}`)
    })
  }

  return (
    <div className="flex items-center gap-2 mb-4">
      <select
        value={searchParams.get("role") ?? ""}
        onChange={handleChange}
        className="border p-2 focus:outline-none"
      >
        <option value="">Semua</option>
        <option value="1">Peserta</option>
        <option value="2">Panitia</option>
      </select>
      <button
        className="p-1 px-3 text-white bg-red-500 cursor-pointer"
        onClick={() => router.push("/")}
      >
        Kembali
      </button>
      {isPending && <span className="text-sm">Memuat...</span>}
    </div>
  )
}

export { RoleFilter }
