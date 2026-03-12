function cloneState(value) {
  const stringify = JSON.stringify(value)
  const parse = JSON.parse(stringify)
  return parse
}

export default cloneState
