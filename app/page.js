import Link from "next/link"

export const instant = false

const Page = () => {
  return (
    <div className="flex flex-col font-k2d min-h-screen max-2-md justify-center items-center gap-3">
      <img
        src="https://pramukadiy.or.id/assets/uploads/2024/08/Wosm-Pos-750x750.png"
        width={160}
      />
      <div className="text-center mb-5">
        <h1 className="font-extrabold">HEROIC CAMP</h1>
        <h2>Gugusdepan 18.119 & 18.120</h2>
        <h3>SMP Negeri 3 Rancah</h3>
      </div>
      <div className="flex gap-3">
        <Link
          className="p-2 px-4 w-full bg-blue-500 text-white rounded-sm"
          href={"/registrasi"}
        >
          Registrasi
        </Link>
        <Link
          className="p-2 px-4 w-full bg-green-500 text-white rounded-sm"
          href={"/presensi"}
        >
          Presensi
        </Link>
      </div>
      <div className="flex">
        <Link
          className="p-2 px-4 w-full bg-violet-500 text-white rounded-sm"
          href={"/rekap"}
        >
          Rekapitulasi
        </Link>
      </div>
    </div>
  )
}

export default Page
