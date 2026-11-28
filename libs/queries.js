import { sql } from "./db"

const registrasiPeserta = async ({ nta, nama, qrCode, role }) => {
  const row = await sql`
    INSERT INTO peserta (nta, nama, qr_code, role)
    VALUES (${nta}, ${nama}, ${qrCode}, ${role})
    ON CONFLICT (nta) DO NOTHING
    RETURNING nama`

  if (row.length > 0) {
    return { status: "terdaftar", nama: row[0].nama }
  }

  const exist = await sql`
    SELECT nama FROM peserta WHERE nta = ${nta}`
  return { status: "sudah_terdaftar", nama: exist[0].nama ?? nama }
}

const presensiPeserta = async ({ qrCode, kode_sesi }) => {
  const peserta = await sql`
    SELECT id, nama FROM peserta WHERE qr_code = ${qrCode}`

  if (peserta.length === 0) {
    return { status: "belum_terdaftar" }
  }

  const { id, nama } = peserta[0]

  const row = await sql`
        INSERT INTO presensi (peserta_id, sesi_id) 
        SELECT ${id}, s.id 
        FROM peserta p, sesi s 
        WHERE p.qr_code = ${qrCode}
        AND s.code = ${kode_sesi}
        ON CONFLICT (peserta_id, sesi_id) DO NOTHING
        RETURNING id`
  return { status: row.length > 0 ? "tercatat" : "duplikat", nama }
}

const cekPeserta = async ({ qrCode }) => {
  const row = await sql`
        SELECT * FROM peserta WHERE qr_code = ${qrCode}`
  return row[0]
}

export { registrasiPeserta, presensiPeserta, cekPeserta }
