import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { slugify } from '../../lib/markdown'

/*
 * Intérprete mínimo para las guías de src/content/guias. Solo admite lo que
 * usan esos textos: títulos (## y ###), párrafos, listas de un nivel, tablas,
 * avisos (>), negrita, cursiva y enlaces. No interpreta HTML.
 */
const linkClass =
  'font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2 hover:text-vetkathia-text'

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

function MarkdownBlock({ block }: { block: string }) {
  if (block.startsWith('### ')) {
    const title = block.slice(4)
    return (
      <h3 className="mt-8 text-xl font-bold leading-snug text-vetkathia-text" id={slugify(title)}>
        {renderInline(title)}
      </h3>
    )
  }
  if (block.startsWith('> '))
    return (
      <p className="mt-6 rounded-2xl border border-vetkathia-accent bg-white px-5 py-4 leading-7 text-vetkathia-text">
        {renderInline(block.slice(2))}
      </p>
    )
  if (block.startsWith('|')) return <MarkdownTable block={block} />

  if (/^(- |\d+\. )/.test(block)) {
    const ordered = /^\d/.test(block)
    const List = ordered ? 'ol' : 'ul'
    return (
      <List
        className={`mt-4 space-y-2.5 pl-6 leading-7 text-vetkathia-text/90 marker:text-vetkathia-primary-dark ${ordered ? 'list-decimal marker:font-bold' : 'list-disc'}`}
      >
        {block.split('\n').map((line) => (
          <li className="pl-1" key={line}>
            {renderInline(line.replace(/^(- |\d+\. )/, ''))}
          </li>
        ))}
      </List>
    )
  }

  return <p className="mt-4 leading-7 text-vetkathia-text/90">{renderInline(block)}</p>
}

export function MarkdownBlocks({ blocks }: { blocks: string[] }) {
  return blocks.map((block) => <MarkdownBlock block={block} key={block} />)
}
