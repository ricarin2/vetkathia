import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'

import { cn } from '../../lib/cn'

type ChoiceGroupProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'children' | 'type' | 'value'
> & {
  error?: string
  helpText?: string
  label: string
  multiple?: boolean
  options: readonly (string | { label: string; value: string })[]
  wrapperClassName?: string
}

/** Opciones siempre a la vista (radio, o casillas con `multiple`), sin desplegable. */
export function ChoiceGroup({
  disabled,
  error,
  helpText,
  label,
  multiple = false,
  options,
  required,
  wrapperClassName,
  ...props
}: ChoiceGroupProps) {
  const groupId = useId()
  const helpId = helpText ? `${groupId}-help` : undefined
  const errorId = error ? `${groupId}-error` : undefined
  const describedBy = [helpId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <fieldset
      aria-describedby={describedBy}
      className={cn('min-w-0', wrapperClassName)}
    >
      <legend className="text-sm font-semibold text-vetkathia-text">
        {label}
        {required ? <span className="text-vetkathia-primary-dark"> *</span> : null}
      </legend>
      {helpText ? (
        <p className="mt-1 text-sm leading-6 text-vetkathia-muted" id={helpId}>
          {helpText}
        </p>
      ) : null}
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => {
          const { label: optionLabel, value } =
            typeof option === 'string' ? { label: option, value: option } : option

          return (
            <label
              className={cn(
                'flex min-h-12 max-w-full cursor-pointer items-center gap-2.5 rounded-2xl border bg-white px-3.5 py-2.5 text-base leading-snug text-vetkathia-text transition-colors',
                'has-[:checked]:border-vetkathia-primary-dark has-[:checked]:bg-vetkathia-surface has-[:checked]:font-semibold',
                'has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-vetkathia-primary-dark/25',
                'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-70',
                error ? 'border-vetkathia-primary-dark' : 'border-vetkathia-border',
              )}
              key={value}
            >
              <input
                aria-describedby={errorId}
                className="h-5 w-5 shrink-0 accent-vetkathia-primary-dark focus:outline-none"
                disabled={disabled}
                required={required && !multiple}
                type={multiple ? 'checkbox' : 'radio'}
                value={value}
                {...props}
              />
              <span className="min-w-0">{optionLabel}</span>
            </label>
          )
        })}
      </div>
      {error ? (
        <p
          className="mt-2 text-sm font-medium leading-6 text-vetkathia-primary-dark"
          id={errorId}
        >
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
