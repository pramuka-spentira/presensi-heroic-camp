import { dibukaPada, sudahDibuka } from "@/libs/schedule"
import { connection } from "next/server"
import { Countdown } from "./Countdown"

const Gate = async ({ children }) => {
  await connection()

  if (!sudahDibuka()) {
    return <Countdown to={dibukaPada().getTime()} />
  }
  return children
}

export { Gate }
