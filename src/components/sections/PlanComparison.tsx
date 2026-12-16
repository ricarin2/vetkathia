import { Check, Minus } from 'lucide-react'

import { euros, pathologyPlans, plans } from '../../data/plans'
import { cn } from '../../lib/cn'

/*
 * Comparador de planes: qué incluye cada opción. Precios de src/data/plans.ts.
 * Hasta lg (móvil y tableta; en móvil, unos 60 px por columna) las dos
 * patologías se funden en una sola columna: tienen el mismo contenido y solo
 * cambia el precio. En escritorio van separadas.
 */
const [valuation, personalized, accompaniment] = plans
const [pathologyMild, pathologyComplex] = pathologyPlans

type Column = {
  name: string
  price: string
  short: string
  /** Solo en escritorio (la patología compleja). */
  desktopOnly?: boolean
  /** Hasta lg, nombre y precio de la columna fundida. */
  merged?: { name: string; price: string }
}

const columns: Column[] = [
  { name: 'Valoración', price: valuation.price, short: 'Valoración' },
  { name: 'Plan', price: personalized.price, short: 'Plan' },
  { name: 'Plan + 1\u00a0mes', price: accompaniment.price, short: 'Plan +\u00a01\u00a0mes' },
  {
    merged: { name: 'Patología', price: `desde ${euros(pathologyMild.amount)}` },
    name: 'Patología leve',
    price: pathologyMild.price,
    short: 'Patología leve',
  },
  { desktopOnly: true, name: 'Patología compleja', price: pathologyComplex.price, short: 'Patología compleja' },
]

type Cell = boolean | string

// Una celda por columna; leve y compleja comparten contenido.
const rows: Array<{ cells: Cell[]; label: string }> = [
  { cells: [true, true, true, true, true], label: 'Videollamada de 60 min' },
  { cells: [true, true, true, true, true], label: 'Revisión de dieta y análisis' },
  { cells: [true, true, true, true, true], label: 'Informe: qué cambiar primero' },
  { cells: [true, true, true, true, true], label: 'Coste mensual por ruta' },
  { cells: [false, '7 días', '7 días', '10 días', '10 días'], label: 'Menú en PDF con cantidades, en' },
  { cells: [false, true, true, true, true], label: 'Transición de 14 días' },
  { cells: [false, true, true, true, true], label: 'Lista de compra' },
  { cells: [false, true, true, true, true], label: 'Diario de heces y apetito' },
  { cells: [false, '7 días', '1 mes', '1 mes', '1 mes'], label: 'Dudas sobre el PDF' },
  { cells: [false, false, true, true, true], label: 'Diario revisado días 3, 7 y 14' },
  { cells: [false, false, 'hasta 2', 'hasta 2', 'hasta 2'], label: 'Ajustes del menú' },
  { cells: [false, false, true, true, true], label: 'Informe para su veterinario' },
  { cells: [false, false, false, true, true], label: 'Adaptado a su diagnóstico' },
]

function CellMark({ value }: { value: Cell }) {
  if (value === false) {
    return (
      <>
        <Minus className="mx-auto h-4 w-4 text-vetkathia-border" aria-hidden="true" />
        <span className="sr-only">No incluido</span>
      </>
    )
  }
  return (
    <span className="flex flex-col items-center gap-0.5">
      <Check className="h-5 w-5 text-vetkathia-primary-dark" aria-hidden="true" />
      {typeof value === 'string' ? (
        <span className="whitespace-nowrap text-[0.6875rem] font-semibold leading-none text-vetkathia-muted">
          {value}
        </span>
      ) : (
        <span className="sr-only">Incluido</span>
      )}
    </span>
  )
}

export function PlanComparison({
  className,
  showTitle = true,
}: {
  className?: string
  showTitle?: boolean
}) {
  return (
    <div className={cn('rounded-[1.75rem] bg-white px-3 py-5 shadow-card sm:p-8', className)}>
      {showTitle ? (
        <h3 className="mb-5 text-balance text-center text-xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-2xl">
          Compara qué incluye cada opción
        </h3>
      ) : null}
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">Comparativa de planes de VetKathia</caption>
        <thead>
          <tr className="border-b-2 border-vetkathia-text">
            <th className="w-[27%] pb-3 sm:w-[34%]" scope="col">
              <span className="sr-only">Qué incluye</span>
            </th>
            {columns.map((column, index) => (
              <th
                className={cn(
                  'px-0.5 pb-3 text-center align-bottom',
                  // La primera columna es algo más ancha para que «Valoración» quepa entera en móvil.
                  index === 0 && 'w-[20%] rounded-t-xl bg-vetkathia-surface pt-2 sm:w-auto',
                  column.desktopOnly && 'hidden lg:table-cell',
                )}
                key={column.name}
                scope="col"
              >
                {column.merged ? (
                  <>
                    <span className="block text-[0.6875rem] font-semibold leading-tight text-vetkathia-text sm:text-sm lg:hidden">
                      {column.merged.name}
                    </span>
                    <span className="mt-1 block text-[0.75rem] font-extrabold tabular-nums leading-tight text-vetkathia-text sm:text-base lg:hidden">
                      {column.merged.price}
                    </span>
                  </>
                ) : null}
                <span
                  className={cn(
                    'block text-[0.6875rem] font-semibold leading-tight text-vetkathia-text sm:text-sm',
                    column.merged && 'hidden lg:block',
                  )}
                >
                  <span className="sm:hidden">{column.short}</span>
                  <span className="hidden sm:inline">{column.name}</span>
                </span>
                <span
                  className={cn(
                    'mt-1 block text-[0.75rem] font-extrabold tabular-nums leading-tight text-vetkathia-text sm:text-base',
                    column.merged && 'hidden lg:block',
                  )}
                >
                  {column.price}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-b border-vetkathia-border last:border-b-0" key={row.label}>
              <th
                className="py-3 pr-1.5 text-[0.78125rem] font-medium leading-snug text-vetkathia-text sm:text-base"
                scope="row"
              >
                {row.label}
              </th>
              {row.cells.map((cell, index) => (
                <td
                  className={cn(
                    'py-3 text-center',
                    index === 0 && 'bg-vetkathia-surface',
                    columns[index]?.desktopOnly && 'hidden lg:table-cell',
                  )}
                  key={index}
                >
                  <CellMark value={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-center text-sm leading-6 text-vetkathia-muted">
        Todos los planes incluyen la valoración. Si ya la hiciste, solo pagas la
        diferencia. La patología compleja es desde {euros(pathologyComplex.amount)}: el
        precio se cierra tras la valoración.
      </p>
    </div>
  )
}
