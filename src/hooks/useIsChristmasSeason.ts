import { useSyncExternalStore } from 'react'

// Del 1 de diciembre al 6 de enero (Reyes), en la fecha local de quien visita la web.
function isChristmasSeason() {
  const today = new Date()
  const month = today.getMonth()

  return month === 11 || (month === 0 && today.getDate() <= 6)
}

function subscribe() {
  return () => {}
}

// En el HTML prerenderizado siempre es `false`: así el adorno no se queda fijo
// si la web no se vuelve a publicar después de Navidad.
export function useIsChristmasSeason() {
  return useSyncExternalStore(subscribe, isChristmasSeason, () => false)
}
