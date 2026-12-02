export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function checkAvailability(available) {
  return new Promise(resolve => {
    setTimeout(() => resolve(available), 900)
  })
}