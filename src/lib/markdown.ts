export type MarkdownSection = { blocks: string[]; id: string; title: string }

export function slugify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Separa la introducción y las secciones de segundo nivel. */
export function parseMarkdown(source: string) {
  const [intro, ...rest] = source.trim().split(/^## /m)
  const toBlocks = (text: string) => text.trim().split(/\n{2,}/).filter(Boolean)

  return {
    intro: toBlocks(intro),
    sections: rest.map((part): MarkdownSection => {
      const lineEnd = part.indexOf('\n')
      const title = part.slice(0, lineEnd).trim()
      return { blocks: toBlocks(part.slice(lineEnd)), id: slugify(title), title }
    }),
  }
}
