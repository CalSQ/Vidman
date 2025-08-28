export const formatDate = (date: Date): string => {
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDay()

  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  const formatted = `${day}/${month}/${year} ${hour}:${minute}:${second}`
  return formatted
}
