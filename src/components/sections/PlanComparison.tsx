import { Check, Minus } from 'lucide-react'
import { Fragment } from 'react'

import { cn } from '../../lib/cn'

/*
 * Comparador de planes: qué incluye cada opción. Precios y contenidos de
 * src/data/plans.ts; si cambian allí, revisa esta tabla.
 */
const columns = [
  { name: ['Valoración'], price: ['59 €'] },
  { name: ['Plan'], price: ['89 €'] },
  { name: ['Con', 'seguimiento'], price: ['129 €'] },
  { name: ['Patología'], price: ['139–', '199 €'] },
]

type Cell = boolean | string

const rows: Array<{ cells: Cell[]; label: string }> = [
  { cells: [true, true, true, true], label: 'Videollamada de 60 min' },
  { cells: [true, true, true, true], label: 'Revisión de analíticas' },
  { cells: [true, true, true, true], label: 'Qué cambiar primero' },
  { cells: [false, '7 días', '7 días', '10 días'], label: 'Menú en PDF' },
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

export function PlanComparison({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-[1.75rem] bg-white p-4 shadow-card sm:p-8', className)}>
      <h3 className="text-balance text-center text-xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-2xl">
        Compara qué incluye cada opción
      </h3>
      <table className="mt-5 w-full table-fixed border-collapse text-left">
        <caption className="sr-only">Comparativa de planes de VetKathia</caption>
        <thead>
          <tr className="border-b-2 border-vetkathia-text">
            <th className="hidden pb-3 sm:table-cell sm:w-[32%]" scope="col">
              <span className="sr-only">Qué incluye</span>
            </th>
            {columns.map((column, index) => (
              <th
                className={cn(
                  'px-0.5 pb-3 text-center align-bottom',
                  index === 0 && 'rounded-t-xl bg-vetkathia-surface pt-2',
                )}
                key={column.name.join(' ')}
                scope="col"
              >
                <span className="block text-[0.8125rem] font-semibold leading-tight text-vetkathia-text sm:text-sm">
                  {column.name.map((part) => (
                    <span className="inline-block whitespace-nowrap" key={part}>
                      {part}&nbsp;
                    </span>
                  ))}
                </span>
                <span className="mt-1 block text-[0.875rem] font-extrabold tabular-nums leading-tight text-vetkathia-text sm:text-base">
                  {column.price.map((part) => (
                    <span className="inline-block whitespace-nowrap" key={part}>
                      {part}
                    </span>
                  ))}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Fragment key={row.label}>
              {/* Móvil: el nombre ocupa su propia fila para dar todo el ancho a las columnas. */}
              <tr className="sm:hidden">
                <td
                  className="pt-3 text-center text-[0.9375rem] font-semibold text-vetkathia-text"
                  colSpan={columns.length}
                >
                  {row.label}
                </td>
              </tr>
              <tr className="border-b border-vetkathia-border last:border-b-0">
                <th
                  className="hidden py-3 pr-2 font-medium leading-snug text-vetkathia-text sm:table-cell sm:text-base"
                  scope="row"
                >
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    className={cn('pt-1.5 pb-3 text-center sm:py-3', index === 0 && 'bg-vetkathia-surface')}
                    key={index}
                  >
                    <CellMark value={cell} />
                  </td>
                ))}
              </tr>
            </Fragment>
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
