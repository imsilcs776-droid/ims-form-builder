export const camelToNormal = text => {
  return typeof text === 'string' ? text.replace(/([A-Z])/g, ' $1') : text
}
