import { Suspense } from "react"
import { RekapPresensi } from "../components/RekapPresensi"
import { RoleFilter } from "../components/RoleFilter"

const Page = async ({ searchParams }) => {
  return (
    <div className="flex flex-col p-4 mx-auto">
      <div className="flex justify-between items-center pr-5">
        <div className="flex flex-col gap-3">
          <h1 className="text-xl font-bold mb-3">
            Heroic Camp - Daftar Presensi
          </h1>
          <Suspense fallback={null}>
            <RoleFilter />
          </Suspense>
        </div>
        <img src="/heroic-camp.png" width={70} />
      </div>
      <Suspense fallback={"Memuat..."}>
        <RekapPresensi searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

export default Page
