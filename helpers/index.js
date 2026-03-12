export const cloneState = value => {
  const stringify = JSON.stringify(value)
  const parse = JSON.parse(stringify)
  return parse
}

export const formatDate = value => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ]
  const dateTime = new Date(value)
  const hours = dateTime.getHours()
  const minutes = dateTime.getMinutes()
  const dayNight = hours >= 12 ? 'PM' : 'AM'
  let halfDay = hours % 12
  halfDay = halfDay || 12
  const leadingZero = minutes < 10 ? `0${minutes}` : minutes
  // Return May 11 2014 9:32 PM
  return `${
    months[dateTime.getMonth()]
  } ${dateTime.getDate()} ${dateTime.getFullYear()} ${halfDay}:${leadingZero} ${dayNight}`
}
