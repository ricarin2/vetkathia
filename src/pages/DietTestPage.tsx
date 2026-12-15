import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Button } from '../components/ui'
import { valuationCreditNote } from '../data/plans'
import { createDietTestPageStructuredData } from '../data/structuredData'
import { trackCTAClick, trackDietTestComplete } from '../lib/analytics'
import { cn } from '../lib/cn'

/*
 * Test orientativo y gratuito. Las respuestas no salen del navegador: no se
 * envían a analítica ni se guardan (son datos de salud del animal).
 */
const questions = [
  '¿Tiene 7 años o más?',
  '¿Ha ganado o perdido peso en el último año?',
  '¿Tiene a menudo heces blandas, gases o vómitos?',
  '¿Come con menos ganas que antes o es muy selectivo?',
  '¿Has cambiado varias veces de comida sin dar con una que le siente bien?',
  '¿Le preparas comida casera o BARF sin una pauta veterinaria?',
]

type Result = { text: string; title: string }

function getResult(yesCount: number): Result {
  if (yesCount === 0) {
    return {
      text: 'Por lo que cuentas, su alimentación parece bien encaminada. Si quieres confirmarlo o vas a cambiarle la comida, una valoración te da una referencia profesional.',
      title: 'Va por buen camino',
    }
  }
  if (yesCount <= 2) {
    return {
      text: 'Hay algún punto que merece la pena revisar. Muchas veces bastan ajustes pequeños en cantidades, tipo de comida o rutina, pero conviene saber cuáles antes de cambiar nada.',
      title: 'Merece una revisión',
    }
  }
  return {
    text: 'Varias respuestas apuntan a que su alimentación necesita una revisión con criterio veterinario. En la valoración vemos qué come, cómo le sienta y por dónde empezar.',
    title: 'Conviene revisarla pronto',
  }
}

export function DietTestPage() {
  const [answers, setAnswers] = useState<boolean[]>([])
  const step = answers.length
  const isDone = step >= questions.length
  const yesCount = answers.filter(Boolean).length
  const result = isDone ? getResult(yesCount) : null

  function answer(value: boolean) {
    const next = [...answers, value]
    setAnswers(next)
    if (next.length === questions.length) {
      trackCTAClick('Test completado', 'test alimentacion')
      trackDietTestComplete(getResult(next.filter(Boolean).length).title)
    }
  }

  return (
    <>
      <SEOHead
        canonicalPath="/test-alimentacion"
        description="Test gratuito de 1 minuto: seis preguntas para saber si la alimentación de tu perro o gato merece una revisión veterinaria."
        title="Test: ¿necesita tu perro o gato revisar su dieta? | VetKathia"
      />
      <StructuredData data={createDietTestPageStructuredData()} />

      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-xl">
          <p className="text-center text-sm font-semibold text-vetkathia-primary-dark">
            Test gratuito · 1 minuto
          </p>
          <h1 className="mt-2 text-center font-sans text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            ¿Necesita tu perro o gato revisar su dieta?
          </h1>

          <div
            aria-live="polite"
            className="mt-8 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8"
          >
            {!isDone ? (
              <>
                <div className="flex items-center justify-between text-sm text-vetkathia-muted">
                  <span>
                    Pregunta {step + 1} de {questions.length}
                  </span>
                  {step > 0 ? (
                    <button
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-semibold text-vetkathia-primary-dark hover:text-vetkathia-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                      onClick={() => setAnswers(answers.slice(0, -1))}
                      type="button"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Atrás
                    </button>
                  ) : null}
                </div>
                <div
                  aria-hidden="true"
                  className="mt-3 h-1.5 overflow-hidden rounded-full bg-vetkathia-border"
                >
                  <div
                    className="h-full rounded-full bg-vetkathia-primary transition-[width] duration-300"
                    style={{ width: `${(step / questions.length) * 100}%` }}
                  />
                </div>

                <h2
                  className="mt-6 min-h-[4.5rem] text-[1.375rem] font-bold leading-snug text-vetkathia-text"
                  key={step}
                >
                  {questions[step]}
                </h2>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { label: 'Sí', value: true },
                    { label: 'No', value: false },
                  ].map(({ label, value }) => (
                    <button
                      className={cn(
                        'min-h-14 cursor-pointer rounded-full border-2 text-lg font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60',
                        'border-vetkathia-border bg-vetkathia-cream text-vetkathia-text hover:border-vetkathia-primary-dark',
                      )}
                      key={label}
                      onClick={() => answer(value)}
                      type="button"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            ) : result ? (
              <>
                <p className="text-sm font-semibold text-vetkathia-muted">Tu resultado</p>
                <h2 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text">
                  {result.title}
                </h2>
                <p className="mt-3 leading-7 text-vetkathia-text/85">{result.text}</p>
                <p className="mt-4 font-semibold text-vetkathia-text">
                  Valoración Nutricional: 60&nbsp;min por videollamada, 59&nbsp;€.
                </p>

                <Button
                  className="mt-6"
                  fullWidth
                  onClick={() => trackCTAClick('Reservar valoración inicial', 'test resultado')}
                  rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                  size="lg"
                  to="/contratar?plan=valuation"
                >
                  Reservar valoración
                </Button>
                <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                  {valuationCreditNote}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6">
                  <Link
                    className="inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
                    to="/planes"
                  >
                    Ver precios
                  </Link>
                  <button
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold text-vetkathia-muted hover:text-vetkathia-text"
                    onClick={() => setAnswers([])}
                    type="button"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Repetir el test
                  </button>
                </div>
              </>
            ) : null}
          </div>

          <p className="mt-6 text-center text-sm leading-6 text-vetkathia-muted">
            Es orientativo y tus respuestas no se guardan. Si los síntomas son
            repentinos o intensos, acude a tu veterinario o a urgencias.
          </p>
        </div>
      </section>
    </>
  )
}
