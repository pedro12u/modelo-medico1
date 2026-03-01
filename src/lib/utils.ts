export const formatPhone = (v: string): string => {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length > 7) return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`
  if (d.length > 2) return `(${d.slice(0,2)}) ${d.slice(2)}`
  return d
}
export const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
