import postgres from "postgres"

const globalForDb = globalThis

const sql =
  globalForDb._sql ??
  postgres(process.env.DATABASE_URL, {
    max: 3,
    idle_timeout: 20,
    connect_timeout: 15,
    prepare: false,
    ssl: process.env.NODE_ENV === "production" ? "require" : false,
  })
if (process.env.NODE_ENV !== "production") globalForDb.sql = sql

export { sql }
