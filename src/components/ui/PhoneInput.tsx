import type { ComponentProps } from 'react'
import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

import { phoneCountries } from '../../data/phoneCountries'
import { cn } from '../../lib/cn'

type PhoneInputProps = {
  /** País elegido (código ISO), para mostrar su prefijo. */
  country?: string
  countryProps: ComponentProps<'select'>
  disabled?: boolean
  error?: string
  inputProps: ComponentProps<'input'>
  label: string
  required?: boolean
}

/** Teléfono con el prefijo del país delante. */
export function PhoneInput({
  country,
  countryProps,
  disabled,
  error,
  inputProps,
  label,
  required,
}: PhoneInputProps) {
  const inputId = useId()
  const errorId = error ? `${inputId}-error` : undefined
  const selected = phoneCountries.find(({ code }) => code === country)

  return (
    <div className="space-y-2">
      <label
        className="block text-sm font-semibold text-vetkathia-text"
        htmlFor={inputId}
      >
        {label}
        {required ? <span className="text-vetkathia-primary-dark"> *</span> : null}
      </label>
      <div
        className={cn(
          'flex min-h-12 rounded-2xl border bg-white text-base text-vetkathia-text shadow-sm',
          'focus-within:border-vetkathia-primary-dark focus-within:ring-4 focus-within:ring-vetkathia-primary-dark/25',
          disabled && 'bg-vetkathia-surface opacity-70',
          error ? 'border-vetkathia-primary-dark' : 'border-vetkathia-border',
        )}
      >
        {/* El desplegable nativo va encima, invisible: la lista enseña el nombre
            completo del país y el campo cerrado solo el prefijo, sin cortarse. */}
        <div className="relative flex shrink-0 items-center gap-1.5 rounded-l-2xl border-r border-vetkathia-border pl-4 pr-2.5 focus-within:bg-vetkathia-surface">
          <span aria-hidden="true" className="whitespace-nowrap">
            {selected ? `${selected.code} ${selected.prefix}` : 'Prefijo'}
          </span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 text-vetkathia-primary-dark"
          />
          <select
            aria-label="País y prefijo del teléfono"
            className="absolute inset-0 h-full w-full cursor-pointer appearance-none text-base opacity-0 disabled:cursor-not-allowed"
            disabled={disabled}
            {...countryProps}
          >
            {phoneCountries.map(({ code, name, prefix }) => (
              <option key={code} value={code}>
                {name} ({prefix})
              </option>
            ))}
          </select>
        </div>
        <input
          aria-describedby={errorId}
          aria-invalid={Boolean(error)}
          autoComplete="tel-national"
          className="w-full min-w-0 flex-1 rounded-r-2xl bg-transparent px-3.5 py-3 outline-none! disabled:cursor-not-allowed"
          disabled={disabled}
          id={inputId}
          inputMode="tel"
          required={required}
          type="tel"
          {...inputProps}
        />
      </div>
      {error ? (
        <p
          className="text-sm font-medium leading-6 text-vetkathia-primary-dark"
          id={errorId}
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}
