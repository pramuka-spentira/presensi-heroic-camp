import { sql } from "@/libs/db"

const fmt = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  day: "2-digit",
  month: "2-digit",
})

const RekapPresensi = async ({ searchParams }) => {
  const { role } = await searchParams
  const roleNum = role === "1" || role === "2" ? Number(role) : null

  const row = await sql`
            SELECT p.nta, p.nama, p.registered_at, p.role,
            MAX(a.scanned_at) FILTER (WHERE s.code = 'd1_pagi') AS d1_pagi,
            MAX(a.scanned_at) FILTER (WHERE s.code = 'd1_sore') AS d1_sore,
            MAX(a.scanned_at) FILTER (WHERE s.code = 'd1_malam') AS d1_malam,
            MAX(a.scanned_at) FILTER (WHERE s.code = 'd2_pagi') AS d2_pagi,
            MAX(a.scanned_at) FILTER (WHERE s.code = 'd2_siang') AS d2_siang 
            FROM peserta p
            LEFT JOIN presensi a ON a.peserta_id = p.id
            LEFT JOIN sesi s ON s.id = a.sesi_id
            WHERE (${roleNum}::int IS NULL OR p.role = ${roleNum}::int)
            GROUP BY p.id
            ORDER BY p.nama
            `
  const cols = ["d1_pagi", "d1_sore", "d1_malam", "d2_pagi", "d2_siang"]
  const cell = (v) => (v ? `✓ ${fmt.format(new Date(v))}` : "-")

  return (
    <main className="">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 border-l border-t text-sm">
          <thead>
            <tr>
              <th rowSpan={2} className="border-b border-r p-1 bg-white">
                NTA
              </th>
              <th
                rowSpan={2}
                className="sticky left-0 z-20 border-b border-r p-1 bg-white"
              >
                Nama
              </th>
              <th colSpan={3} className="border-b border-r p-1 bg-white">
                Hari Pertama
              </th>
              <th colSpan={2} className="border-b border-r p-1 bg-white">
                Hari Kedua
              </th>
            </tr>
            <tr>
              <th className="border-b border-r p-2 bg-white">Check In</th>
              <th className="border-b border-r p-2 bg-white">Sore</th>
              <th className="border-b border-r p-2 bg-white">Malam</th>
              <th className="border-b border-r p-2 bg-white">Pagi</th>
              <th className="border-b border-r p-2 bg-white">Check Out</th>
            </tr>
          </thead>
          <tbody>
            {row.map((r) => (
              <tr key={r.nta}>
                <td className="px-3 border-b border-r">{r.nta}</td>
                <td className="sticky left-0 z-10 px-3 border-b border-r bg-white text-nowrap">
                  {r.nama}
                </td>
                {cols.map((p) => (
                  <td key={p} className="px-3 border-b border-r text-nowrap">
                    {cell(r[p])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export { RekapPresensi }
