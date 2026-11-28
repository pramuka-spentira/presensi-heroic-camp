import { NextResponse } from "next/server"

const POST = async (request, { params }) => {
  const { kode } = await params
  const req = await fetch(
    `https://api.ayopramuka-kwarnas.id/api/giat/profile-anggota/${kode}`,
  )
  const res = await req.json()
  return NextResponse.json(res, { status: req.status })
}

export { POST }
