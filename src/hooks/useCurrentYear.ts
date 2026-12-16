import { useSyncExternalStore } from 'react'

// Año en que se generó el HTML estático (lo fija `define` en vite.config.ts,
// igual en el build del cliente y en el del prerender).
const buildYear = __BUILD_YEAR__

const subscribe = () => () => {}
const getYear = () => new Date().getFullYear()
const getBuildYear = () => buildYear

/**
 * Año actual sin errores de hidratación: al hidratar usa el año del HTML
 * prerenderizado y, justo después, el del navegador (p. ej. tras el 1 de enero
 * con un build del año anterior).
 */
export function useCurrentYear() {
  return useSyncExternalStore(subscribe, getYear, getBuildYear)
}
