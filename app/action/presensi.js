"use server"

import { cekPeserta, presensiPeserta, registrasiPeserta } from "@/libs/queries"

const registrasi = async (data) => {
  return registrasiPeserta(data)
}

const presensi = async (data) => {
  return presensiPeserta(data)
}

const peserta = async (data) => {
  return cekPeserta(data)
}

export { registrasi, presensi, peserta }
