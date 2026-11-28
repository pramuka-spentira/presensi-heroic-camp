const SESI_PRESENSI = [
  { code: "d1_pagi", label: "Hari 1 - Check In" },
  { code: "d1_sore", label: "Hari 1 - Sore" },
  { code: "d1_malam", label: "Hari 1 - Malam" },
  { code: "d2_pagi", label: "Hari 2 - Pagi" },
  { code: "d2_siang", label: "Hari 2 - Check Out" },
]

const RANGES = [
  { code: "d1_pagi", from: "2026-12-11T06:00+07:00" },
  { code: "d1_sore", from: "2026-12-11T14:00+07:00" },
  { code: "d1_malam", from: "2026-12-11T21:00+07:00" },
  { code: "d2_pagi", from: "2026-12-12T06:00+07:00" },
  { code: "d2_siang", from: "2026-12-12T11:00+07:00" },
]

const rekomendasiSesi = (now = new Date()) => {
  let current = RANGES[0].code
  for (const r of RANGES) {
    if (now >= new Date(r.from)) current = r.code
  }
  return current
}

export { SESI_PRESENSI, RANGES, rekomendasiSesi }
