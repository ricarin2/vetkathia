import { ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { cn } from '../../lib/cn'

export type AccordionItem = {
  content: ReactNode
  id: string
  /** Enlace interno opcional bajo la respuesta (no entra en el JSON-LD). */
  link?: { href: string; label: string }
  title: string
}

type AccordionProps = {
  className?: string
  defaultOpenFirst?: boolean
  items: AccordionItem[]
  onItemOpen?: (item: AccordionItem) => void
}

export function Accordion({
  className,
  defaultOpenFirst = false,
  items,
  onItemOpen,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(
    () => new Set(defaultOpenFirst && items[0] ? [items[0].id] : []),
  )

  const toggleItem = (item: AccordionItem) => {
    setOpenItems((current) => {
      const next = new Set(current)

      if (next.has(item.id)) {
        next.delete(item.id)
      } else {
        next.add(item.id)
        onItemOpen?.(item)
      }

      return next
    })
  }

  return (
    <div className={cn('space-y-2 sm:space-y-2.5', className)}>
      {items.map((item) => {
        const isOpen = openItems.has(item.id)
        const panelId = `accordion-panel-${item.id}`

        return (
          <div
            className={cn(
              'rounded-[1.15rem] border border-vetkathia-border/34 bg-white/76 px-4 py-2.5 transition-[background-color,border-color] duration-[260ms] ease-out hover:border-vetkathia-border/70 hover:bg-white sm:px-5 sm:py-3',
              isOpen && 'border-vetkathia-border/75 bg-white',
            )}
            key={item.id}
          >
            <button
              aria-controls={panelId}
              aria-expanded={isOpen}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-[1rem] text-left text-base font-semibold leading-6 text-vetkathia-text focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-vetkathia-primary-dark/60 sm:text-lg"
              onClick={() => toggleItem(item)}
              type="button"
            >
              <span className="pr-2">{item.title}</span>
              <span
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-vetkathia-border/55 bg-vetkathia-cream text-vetkathia-primary-dark transition-[background-color,border-color] duration-[260ms] ease-out',
                  isOpen && 'border-vetkathia-border bg-white',
                )}
              >
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-[380ms] ease-out motion-reduce:transition-none',
                    isOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </span>
            </button>
            <div
              className={cn(
                'grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin] duration-[380ms] ease-out motion-reduce:transition-none',
                isOpen && 'mt-2.5 grid-rows-[1fr] opacity-100',
              )}
              id={panelId}
            >
              <div className="overflow-hidden border-t border-vetkathia-border/38 pt-3">
                <div className="text-sm leading-7 text-vetkathia-muted sm:text-base">
                  {item.content}
                  {item.link ? (
                    <p className="mt-2">
                      <Link
                        className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text"
                        to={item.link.href}
                      >
                        {item.link.label}
                      </Link>
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
