export type MarkdownSection = { blocks: string[]; id: string; title: string }

export function slugify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Texto sin marcas (negrita, cursiva y enlaces), para los datos estructurados. */
export function toPlainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*+/g, '')
}

/** Agrupa los bloques de «Preguntas frecuentes»: cada ### es una pregunta. */
export function toFaqItems(blocks: string[]) {
  const items: { blocks: string[]; question: string }[] = []
  for (const block of blocks) {
    if (block.startsWith('### ')) items.push({ blocks: [], question: block.slice(4) })
    else items.at(-1)?.blocks.push(block)
  }
  return items
}

/** Separa la introducción y las secciones de segundo nivel. */
export function parseMarkdown(source: string) {
  const [intro, ...rest] = source.trim().replace(/(\d) %/g, '$1\u00a0%').split(/^## /m)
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
