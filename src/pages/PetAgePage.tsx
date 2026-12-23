import { ArrowRight, Cat, Dog, RotateCcw } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/Input'
import {
  dogStudyMinKg,
  getPetAge,
  lifeStages,
  petAgeSources,
  petAgeTable,
  type PetAgeInput,
  type PetSpecies,
} from '../data/petAge'
import { createPetAgePageStructuredData, petAgePageDescription } from '../data/structuredData'
import { trackAgeCalculatorComplete, trackCTAClick } from '../lib/analytics'
import { cn } from '../lib/cn'

/*
 * Calculadora gratuita, sin email. Todo se calcula en el navegador: la edad, el
 * peso y la especie no se envían ni se guardan, tampoco en la analítica.
 */
const speciesOptions = [
  { icon: Dog, label: 'Perro', value: 'dog' },
  { icon: Cat, label: 'Gato', value: 'cat' },
] as const

type FormErrors = { age?: string; weight?: string }

/** Acepta coma o punto decimal. Vacío o texto no numérico devuelve NaN. */
function parseNumber(value: string) {
  const text = value.trim().replace(',', '.')
  return text === '' ? Number.NaN : Number(text)
}

function formatYears(years: number) {
  return Number.isInteger(years) ? `${years} años` : `${Math.floor(years)} años y medio`
}

export function PetAgePage() {
  const [species, setSpecies] = useState<PetSpecies>('dog')
  const [years, setYears] = useState('')
  const [months, setMonths] = useState('')
  const [weight, setWeight] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState<PetAgeInput | null>(null)
  const resultRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (submitted) resultRef.current?.focus()
  }, [submitted])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const yearsValue = years.trim() === '' ? 0 : parseNumber(years)
    const monthsValue = months.trim() === '' ? 0 : parseNumber(months)
    const weightValue = parseNumber(weight)
    const nextErrors: FormErrors = {}

    if (!(yearsValue >= 0 && yearsValue <= 30) || !(monthsValue >= 0 && monthsValue <= 11)) {
      nextErrors.age = 'Revisa la edad: hasta 30 años y de 0 a 11 meses.'
    } else if (yearsValue + monthsValue === 0) {
      nextErrors.age = 'Escribe su edad en años, en meses o en ambos.'
    }
    if (species === 'dog' && !(weightValue >= 0.5 && weightValue <= 120)) {
      nextErrors.weight = 'Escribe su peso en kilos, por ejemplo 12,5.'
    }

    setErrors(nextErrors)
    if (nextErrors.age || nextErrors.weight) return

    setSubmitted({
      species,
      weightKg: species === 'dog' ? weightValue : undefined,
      years: yearsValue + monthsValue / 12,
    })
    trackAgeCalculatorComplete()
  }

  const result = submitted ? getPetAge(submitted) : null
  const stage = submitted && result ? lifeStages[submitted.species][result.stage] : null

  return (
    <>
      <SEOHead
        canonicalPath="/calculadora-edad-perro-gato"
        description={petAgePageDescription}
        title="Calculadora de edad de perros y gatos en años humanos | VetKathia"
      />
      <StructuredData data={createPetAgePageStructuredData()} />

      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-xl">
          <h1 className="text-center font-sans text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            ¿Qué edad tiene tu perro o gato en años humanos?
          </h1>
          <p className="mx-auto mt-4 max-w-md text-center leading-7 text-vetkathia-text/85">
            Calculadora gratuita basada en estudios y guías veterinarias, que puedes consultar
            más abajo.
          </p>

          <div className="mt-8 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8">
            {!submitted || !result || !stage ? (
              <form noValidate onSubmit={handleSubmit}>
                <div aria-label="¿Es perro o gato?" className="grid grid-cols-2 gap-3" role="group">
                  {speciesOptions.map(({ icon: Icon, label, value }) => (
                    <button
                      aria-pressed={species === value}
                      className={cn(
                        'flex min-h-14 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 text-lg font-semibold text-vetkathia-text transition-[background-color,border-color] duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60',
                        species === value
                          ? 'border-vetkathia-primary-dark bg-vetkathia-surface'
                          : 'border-vetkathia-border bg-vetkathia-cream hover:border-vetkathia-primary-dark',
                      )}
                      key={value}
                      onClick={() => {
                        setSpecies(value)
                        setErrors({})
                      }}
                      type="button"
                    >
                      <Icon aria-hidden="true" className="h-6 w-6 text-vetkathia-primary-dark" />
                      {label}
                    </button>
                  ))}
                </div>

                <fieldset aria-describedby={errors.age ? 'edad-error' : undefined} className="mt-6">
                  <legend className="font-bold text-vetkathia-text">¿Qué edad tiene?</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <Input
                      autoComplete="off"
                      inputMode="numeric"
                      label="Años"
                      onChange={(event) => setYears(event.target.value)}
                      placeholder="0"
                      value={years}
                    />
                    <Input
                      autoComplete="off"
                      inputMode="numeric"
                      label="Meses"
                      onChange={(event) => setMonths(event.target.value)}
                      placeholder="0"
                      value={months}
                    />
                  </div>
                  {errors.age ? (
                    <p
                      className="mt-2 text-sm font-medium leading-6 text-vetkathia-primary-dark"
                      id="edad-error"
                      role="alert"
                    >
                      {errors.age}
                    </p>
                  ) : null}
                </fieldset>

                {species === 'dog' ? (
                  <Input
                    autoComplete="off"
                    error={errors.weight}
                    helpText="Si aún crece o le sobran kilos, pon el peso que debería tener de adulto."
                    inputMode="decimal"
                    label="Peso en kilos"
                    onChange={(event) => setWeight(event.target.value)}
                    placeholder="12,5"
                    value={weight}
                    wrapperClassName="mt-5"
                  />
                ) : null}

                <Button className="mt-6" fullWidth size="lg" type="submit">
                  Calcular su edad
                </Button>
                <p className="mt-3 text-center text-sm leading-6 text-vetkathia-muted">
                  Sin email. No guardamos estos datos.
                </p>
              </form>
            ) : (
              <>
                <h2
                  className="text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text focus:outline-none"
                  ref={resultRef}
                  tabIndex={-1}
                >
                  {result.humanAge ? (
                    <>
                      Equivale a{' '}
                      <span className="text-vetkathia-primary-dark">
                        {result.humanAge}
                      </span>
                    </>
                  ) : (
                    'Todavía no tiene un equivalente fiable'
                  )}
                </h2>
                {result.humanAge ? null : (
                  <p className="mt-3 leading-7 text-vetkathia-text/85">
                    El estudio que usamos para perros empieza en el primer año de vida. Antes, cada
                    raza crece a un ritmo muy distinto y dar una cifra sería inventarla.
                  </p>
                )}
                {submitted.weightKg !== undefined &&
                submitted.weightKg < dogStudyMinKg &&
                result.humanAge ? (
                  <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                    El estudio no incluyó perros de menos de 7 kg. Usamos el grupo más cercano (7 a
                    13 kg), así que tómalo como una aproximación.
                  </p>
                ) : null}

                <div className="mt-6 border-t border-vetkathia-border pt-5">
                  <h3 className="text-lg font-bold text-vetkathia-text">
                    Su etapa de vida: {stage.name.toLowerCase()}
                  </h3>
                  {result.seniorStart ? (
                    <p className="mt-2 leading-7 text-vetkathia-text/85">
                      Con su peso, la etapa senior empieza hacia los{' '}
                      {formatYears(result.seniorStart)}.
                    </p>
                  ) : null}
                  <h3 className="mt-5 text-lg font-bold text-vetkathia-text">
                    Qué vigilar en su alimentación
                  </h3>
                  <p className="mt-2 leading-7 text-vetkathia-text/85">{stage.feeding}</p>
                  <p className="mt-2 text-sm text-vetkathia-muted">Fuente: {stage.source}.</p>
                </div>

                <div className="mt-6 border-t border-vetkathia-border pt-5">
                  <p className="font-semibold leading-7 text-vetkathia-text">
                    ¿Lo que come le va bien a su edad? Compruébalo con siete preguntas.
                  </p>
                  <Button
                    className="mt-4"
                    fullWidth
                    onClick={() => trackCTAClick('Hacer el test', 'calculadora edad')}
                    rightIcon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}
                    size="lg"
                    to="/test-alimentacion"
                  >
                    Hacer el test gratis
                  </Button>
                  <button
                    className="mx-auto mt-3 flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold text-vetkathia-muted hover:text-vetkathia-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                    onClick={() => setSubmitted(null)}
                    type="button"
                  >
                    <RotateCcw aria-hidden="true" className="h-4 w-4" />
                    Calcular otra edad
                  </button>
                </div>
              </>
            )}
          </div>

          <p className="mt-6 text-center text-sm leading-6 text-vetkathia-muted">
            Es orientativo: cada animal envejece a su ritmo. No sustituye la exploración de tu
            veterinario.
          </p>

          <h2 className="mt-14 text-2xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-3xl">
            Por qué no vale multiplicar por&nbsp;7
          </h2>
          <p className="mt-3 leading-7 text-vetkathia-text/85">
            Perros y gatos maduran muy deprisa al principio y después envejecen más despacio. En los
            perros, además, cuenta el tamaño: los grandes viven menos de media, así que con los
            mismos años son «mayores» que uno pequeño.
          </p>

          <h2 className="mt-10 text-2xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-3xl">
            Tabla de edades en años humanos
          </h2>
          <table className="mt-5 w-full table-fixed text-center text-sm tabular-nums text-vetkathia-text sm:text-base">
            <caption className="sr-only">
              Edad humana aproximada de gatos y de perros según su peso adulto
            </caption>
            <thead>
              <tr className="border-b-2 border-vetkathia-border align-bottom">
                <th className="py-2 text-left font-semibold" rowSpan={2} scope="col">
                  Años
                </th>
                <th className="px-1 py-2 font-semibold" rowSpan={2} scope="col">
                  {petAgeTable.columns[0]}
                </th>
                <th
                  className="px-1 pt-2 font-semibold"
                  colSpan={petAgeTable.columns.length - 1}
                  scope="colgroup"
                >
                  Perro, según su peso
                </th>
              </tr>
              <tr className="border-b-2 border-vetkathia-border align-bottom">
                {petAgeTable.columns.slice(1).map((column) => (
                  <th className="px-1 py-2 text-xs font-semibold sm:text-sm" key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {petAgeTable.rows.map((row) => (
                <tr className="border-b border-vetkathia-border" key={row.years}>
                  <th className="py-2.5 text-left font-bold" scope="row">
                    {row.years}
                  </th>
                  {row.values.map((value, index) => (
                    <td className="px-1 py-2.5" key={petAgeTable.columns[index]}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <details className="mt-10 rounded-2xl border border-vetkathia-border bg-white/60 px-5 py-4">
            <summary className="cursor-pointer font-semibold text-vetkathia-text">
              En qué se basa esta calculadora
            </summary>
            <div className="mt-3 space-y-3 text-sm leading-6 text-vetkathia-text/85">
              <p>
                <strong>Edad del perro.</strong> Usamos la fórmula de un estudio con 23.535 perros
                de hospitales veterinarios de Estados Unidos y Canadá, que ajusta la edad según el
                peso. No incluyó perros de menos de 7 kg.
              </p>
              <p>
                <strong>Edad del gato.</strong> Usamos la tabla de la asociación de veterinarios
                felinos AAFP. Es una referencia orientativa de expertos, no el resultado de un
                estudio. Un estudio de 2026 que compara cómo envejece el cerebro da una cifra
                parecida: un gato de unos 15 años corresponde a una persona de unos 80.
              </p>
              <p>
                <strong>Etapas de vida.</strong> Son las de las guías de la AAHA y la AAFP. En
                perros, la AAHA llama senior al último 25 % de la vida esperada. Nosotros lo
                calculamos con la esperanza de vida de cada tamaño, así que es una estimación.
              </p>
              <p>
                <strong>La fórmula del ADN.</strong> En 2020 se publicó otra fórmula basada en
                cambios del ADN. No la usamos porque se hizo sobre todo con labradores y sus autores
                avisan de que puede cambiar en otras razas.
              </p>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-6">
              {petAgeSources.map((source) => (
                <li key={source.href}>
                  <a
                    className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2 hover:text-vetkathia-text"
                    href={source.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {source.label}
                  </a>
                  <span className="block text-vetkathia-muted">{source.citation}</span>
                </li>
              ))}
            </ul>
          </details>

          <p className="mt-8 text-center leading-7 text-vetkathia-muted">
            ¿Quieres revisar su dieta con una veterinaria?{' '}
            <Link
              className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
              to="/planes"
            >
              Ver planes y precios
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
