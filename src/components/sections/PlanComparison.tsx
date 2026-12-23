import { Check, Minus } from 'lucide-react'

import { euros, pathologyPlans, plans } from '../../data/plans'
import { cn } from '../../lib/cn'

/*
 * Comparador de planes: qué incluye cada opción. Precios de src/data/plans.ts.
 * Cada fila lleva una explicación corta de qué significa para el cliente. En
 * móvil el texto de la fila ocupa todo el ancho y las marcas van debajo.
 * Hasta lg (móvil y tableta) las dos patologías se funden en una sola columna:
 * tienen el mismo contenido y solo cambia el precio. En escritorio van separadas.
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
  // \u00ad: guion opcional, por si la palabra no cabe en móvil.
  { name: 'Personalizado', price: personalized.price, short: 'Persona\u00adlizado' },
  { name: 'Acompaña\u00admiento', price: accompaniment.price, short: 'Acompaña\u00admiento' },
  {
    merged: { name: 'Patología', price: `desde ${euros(pathologyMild.amount)}` },
    name: 'Patología leve',
    price: pathologyMild.price,
    short: 'Patología leve',
  },
  { desktopOnly: true, name: 'Patología compleja', price: pathologyComplex.price, short: 'Patología compleja' },
]

type Cell = boolean | { text: string }

// Una celda por columna; leve y compleja comparten contenido.
// `text` es una celda solo con texto (sin marca de incluido).
const rows: Array<{ cells: Cell[]; hint: string; label: string }> = [
  {
    cells: [true, true, true, true, true],
    hint: 'Hablamos por vídeo sobre su caso',
    label: 'Videollamada de 60 min',
  },
  {
    cells: [true, true, true, true, true],
    hint: 'Lo rellenas antes, para preparar la cita',
    label: 'Cuestionario previo',
  },
  {
    cells: [true, true, true, true, true],
    hint: 'Los análisis, si los tienes',
    label: 'Revisión de lo que come y sus análisis',
  },
  {
    cells: [true, true, true, true, true],
    hint: 'Cuánto te costaría cada opción',
    label: 'Coste aproximado al mes',
  },
  {
    cells: [false, true, true, true, true],
    hint: 'Qué cambiar primero y ruta recomendada',
    label: 'Informe de 1 página',
  },
  {
    cells: [false, true, true, true, true],
    hint: 'Qué darle y cuánto',
    label: 'Menú en PDF con cantidades exactas',
  },
  {
    cells: [false, { text: '7 días' }, { text: '7 días' }, { text: '10 días' }, { text: '10 días' }],
    hint: 'Contado desde la videollamada',
    label: 'Plazo máximo para recibir el menú',
  },
  {
    cells: [false, true, true, true, true],
    hint: 'Con 2–3 opciones por categoría',
    label: 'Lista de compra',
  },
  {
    cells: [false, false, true, true, true],
    hint: 'Para cambiar de comida poco a poco (transición)',
    label: 'Calendario de 14 días',
  },
  {
    cells: [false, false, true, true, true],
    hint: 'Para apuntar su apetito y sus heces',
    label: 'Diario',
  },
  {
    cells: [false, false, { text: '1 mes' }, { text: '1 mes' }, { text: '1 mes' }],
    hint: 'Me escribes tus dudas y te respondo',
    label: 'Seguimiento solo por email',
  },
  {
    cells: [false, false, true, true, true],
    hint: 'Lo reviso los días 3, 7 y 14',
    label: 'Revisión de su diario',
  },
  {
    cells: [false, false, { text: 'hasta 2' }, { text: 'hasta 2' }, { text: 'hasta 2' }],
    hint: 'Si no le sienta bien',
    label: 'Cambios del menú',
  },
  {
    cells: [false, false, false, true, true],
    hint: 'Según el diagnóstico de su veterinario',
    label: 'Menú adaptado a su enfermedad',
  },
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
  if (typeof value === 'object') {
    return (
      <span className="text-[0.75rem] font-bold leading-tight text-vetkathia-text sm:text-sm">
        {value.text}
      </span>
    )
  }
  return (
    <>
      <Check className="mx-auto h-5 w-5 text-vetkathia-primary-dark" aria-hidden="true" />
      <span className="sr-only">Incluido</span>
    </>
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
      {/* Hasta lg las dos patologías comparten columna: aquí se ve el precio de cada una. */}
      <p className="mb-2 text-center text-sm leading-6 text-vetkathia-muted lg:hidden">
        <span className="block">Patología leve: {pathologyMild.price}</span>
        <span className="block">Patología compleja: {pathologyComplex.price}</span>
      </p>
      {/* Los role explícitos conservan la tabla para lectores de pantalla: en móvil las filas son grid. */}
      <table
        className="w-full table-fixed border-collapse text-left max-sm:block"
        role="table"
      >
        <caption className="sr-only">Comparativa de planes de VetKathia</caption>
        <thead
          // En móvil la tabla es larga: los nombres de los planes se quedan a la vista bajo el menú.
          className="max-sm:sticky max-sm:top-16 max-sm:z-10 max-sm:block max-sm:bg-white max-sm:pt-3"
          role="rowgroup"
        >
          <tr
            className="border-b-2 border-vetkathia-text max-sm:grid max-sm:grid-cols-4 max-sm:items-end"
            role="row"
          >
            <th className="pb-3 max-sm:sr-only sm:w-[34%]" role="columnheader" scope="col">
              <span className="sr-only">Qué incluye</span>
            </th>
            {columns.map((column, index) => (
              <th
                className={cn(
                  'px-0.5 pb-3 text-center align-bottom',
                  index === 0 && 'sm:rounded-t-xl sm:bg-vetkathia-surface sm:pt-2',
                  column.desktopOnly && 'hidden lg:table-cell',
                )}
                key={column.name}
                role="columnheader"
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
        <tbody className="max-sm:block" role="rowgroup">
          {rows.map((row) => (
            <tr
              className="border-b border-vetkathia-border last:border-b-0 max-sm:grid max-sm:grid-cols-4 max-sm:py-3"
              key={row.label}
              role="row"
            >
              <th
                className="font-semibold leading-snug text-vetkathia-text max-sm:col-span-4 sm:py-3 sm:pr-3"
                role="rowheader"
                scope="row"
              >
                {row.label}
                <span className="mt-0.5 block text-sm font-normal leading-5 text-vetkathia-muted">
                  {row.hint}
                </span>
              </th>
              {row.cells.map((cell, index) => (
                <td
                  className={cn(
                    'text-center max-sm:pt-2.5 sm:py-3',
                    index === 0 && 'sm:bg-vetkathia-surface',
                    columns[index]?.desktopOnly && 'hidden lg:table-cell',
                  )}
                  key={index}
                  role="cell"
                >
                  <CellMark value={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
