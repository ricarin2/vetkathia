import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { slugify } from '../../lib/markdown'
import { GuideFigure, GuideIcon } from './GuideDrawings'

/*
 * Intérprete mínimo para las guías de src/content/guias. Solo admite lo que
 * usan esos textos: títulos (## y ###), párrafos, listas de un nivel, tablas,
 * avisos (>), listas con dibujo (- :nombre:), dibujos (!figura:nombre), negrita, cursiva y enlaces. No interpreta HTML.
 */
const linkClass =
  'text-vetkathia-primary-dark underline decoration-1 underline-offset-[3px] hover:text-vetkathia-text'

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\[((?:[^\]])+)\]\(([^)\s]+)\)|\*([^*]+)\*/g
  let last = 0

  for (const match of text.matchAll(pattern)) {
    const [whole, bold, label, href, italic] = match
    const key = match.index
    if (key > last) nodes.push(text.slice(last, key))

    if (bold) nodes.push(<strong key={key}>{renderInline(bold)}</strong>)
    else if (italic) nodes.push(<em key={key}>{italic}</em>)
    else if (href.startsWith('/'))
      nodes.push(
        <Link className={linkClass} key={key} to={href}>
          {renderInline(label)}
        </Link>,
      )
    else
      nodes.push(
        <a className={linkClass} href={href} key={key} rel="noopener noreferrer" target="_blank">
          {renderInline(label)}
        </a>,
      )
    last = key + whole.length
  }

  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

function MarkdownTable({ block }: { block: string }) {
  const [head, , ...rows] = block.split('\n').map((line) =>
    line
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((cell) => cell.trim()),
  )

  // En móvil cada fila se apila con el nombre de su columna: tres columnas de
  // texto no caben. Los `role` conservan la tabla para lectores de pantalla.
  return (
    <table className="mt-5 block w-full text-left leading-6 sm:table" role="table">
      <thead className="sr-only sm:not-sr-only sm:table-header-group" role="rowgroup">
        <tr className="border-b-2 border-vetkathia-border" role="row">
          {head.map((cell) => (
            <th className="py-2 pr-4 align-bottom font-bold" key={cell} role="columnheader" scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block border-t-2 border-vetkathia-border sm:table-row-group sm:border-0" role="rowgroup">
        {rows.map((row) => (
          <tr className="block border-b border-vetkathia-border py-3 sm:table-row" key={row[0]} role="row">
            {row.map((cell, index) =>
              index === 0 ? (
                <th
                  className="block font-bold sm:table-cell sm:w-[28%] sm:py-3 sm:pr-4 sm:align-top"
                  key={head[index]}
                  role="rowheader"
                  scope="row"
                >
                  {renderInline(cell)}
                </th>
              ) : (
                <td
                  className="mt-1.5 block text-vetkathia-text/90 sm:table-cell sm:py-3 sm:pr-4 sm:align-top"
                  key={head[index]}
                  role="cell"
                >
                  <span aria-hidden="true" className={head.length > 2 ? 'block text-sm text-vetkathia-muted sm:hidden' : 'hidden'}>
                    {head[index]}
                  </span>
                  {renderInline(cell)}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Lista con dibujo: `- :nombre: **Título.** Texto`. */
function IconList({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-5 divide-y divide-vetkathia-border border-y border-vetkathia-border">
      {lines.map((item) => {
        const [, icon, title, text] = item.match(/^- :(\w+): \*\*(.+?)\*\* (.+)$/) ?? []
        return (
          <li className="flex items-center gap-4 py-3.5" key={item}>
            <GuideIcon name={icon} />
            <div className="leading-7">
              <strong className="block leading-6 text-vetkathia-text">{title.replace(/\.$/, '')}</strong>
              {renderInline(text)}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Pasos unidos por una línea, para seguir el orden de un vistazo. */
function StepList({ lines }: { lines: string[] }) {
  return (
    <ol className="mt-6">
      {lines.map((item, index) => (
        <li className="relative flex gap-4 pb-6 last:pb-0 [&:last-child>span:first-child]:hidden" key={item}>
          <span aria-hidden="true" className="absolute bottom-0 left-[1.0625rem] top-9 w-0.5 bg-vetkathia-border" />
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-vetkathia-text text-base font-bold text-white"
          >
            {index + 1}
          </span>
          <div className="pt-1 leading-7">{renderInline(item.replace(/^\d+\. /, ''))}</div>
        </li>
      ))}
    </ol>
  )
}

function MarkdownBlock({ block }: { block: string }) {
  const lines = block.split('\n')

  if (block.startsWith('!figura:')) return <GuideFigure name={block.slice(8)} />
  if (block.startsWith('### ')) {
    const title = block.slice(4)
    return (
      <h3 className="mt-9 text-xl font-bold leading-snug text-vetkathia-text" id={slugify(title)}>
        {renderInline(title)}
      </h3>
    )
  }
  if (block.startsWith('> '))
    return (
      <p className="-mx-5 mt-7 bg-vetkathia-surface px-5 py-5 leading-7 text-vetkathia-text sm:mx-0 sm:px-6">
        {renderInline(block.slice(2))}
      </p>
    )
  if (block.startsWith('|')) return <MarkdownTable block={block} />
  if (block.startsWith('- :')) return <IconList lines={lines} />
  if (/^\d+\. /.test(block)) return <StepList lines={lines} />
  if (block.startsWith('- '))
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 marker:text-vetkathia-muted">
        {lines.map((item) => (
          <li className="pl-1" key={item}>
            {renderInline(item.slice(2))}
          </li>
        ))}
      </ul>
    )

  return <p className="mt-5 leading-[1.7]">{renderInline(block)}</p>
}

export function MarkdownBlocks({ blocks }: { blocks: string[] }) {
  return blocks.map((block) => <MarkdownBlock block={block} key={block} />)
}
