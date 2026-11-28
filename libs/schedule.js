const dibukaPada = () => {
  return new Date(process.env.OPEN_AT)
}

const sudahDibuka = () => {
  return Date.now() >= dibukaPada().getTime()
}

export { dibukaPada, sudahDibuka }
