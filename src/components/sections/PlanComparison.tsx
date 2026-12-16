import { Check, Minus } from 'lucide-react'

import { cn } from '../../lib/cn'

/*
 * Comparador de planes: qué incluye cada opción. Precios y contenidos de
 * src/data/plans.ts; si cambian allí, revisa esta tabla.
 * `short` es el nombre en móvil, donde cada columna mide unos 60 px.
 */
const columns = [
  { name: 'Valoración', price: '59 €', short: 'Valoración' },
  { name: 'Plan', price: '89 €', short: 'Plan' },
  { name: 'Plan + 1\u00a0mes', price: '129 €', short: 'Plan +\u00a01\u00a0mes' },
  { name: 'Patología', price: '139–199 €', short: 'Patología' },
]

type Cell = boolean | string

const rows: Array<{ cells: Cell[]; label: string }> = [
  { cells: [true, true, true, true], label: 'Videollamada de 60 min' },
  { cells: [true, true, true, true], label: 'Revisión de análisis' },
  { cells: [true, true, true, true], label: 'Qué cambiar primero' },
  { cells: [false, 'en 7 días', 'en 7 días', 'en 10 días'], label: 'Menú en PDF' },
  { cells: [false, true, true, true], label: 'Cantidades exactas' },
  { cells: [false, true, true, true], label: 'Guía de transición' },
  { cells: [false, false, false, true], label: 'Adaptado a su patología' },
  { cells: [false, false, true, true], label: '1 mes de seguimiento' },
  { cells: [false, false, true, true], label: 'Ajustes del plan' },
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
                )}
                key={column.name}
                scope="col"
              >
                <span className="block text-[0.6875rem] font-semibold leading-tight text-vetkathia-text sm:text-sm">
                  <span className="sm:hidden">{column.short}</span>
                  <span className="hidden whitespace-nowrap sm:inline">{column.name}</span>
                </span>
                <span className="mt-1 block text-[0.75rem] font-extrabold tabular-nums leading-tight text-vetkathia-text sm:text-base">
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
                  className={cn('py-3 text-center', index === 0 && 'bg-vetkathia-surface')}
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
        diferencia.
      </p>
    </div>
  )
}
