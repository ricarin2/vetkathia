import { ArrowLeft, ArrowRight, Check, LoaderCircle, RotateCcw } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router'

import { BookingButton } from '../components/common/BookingButton'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Checkbox } from '../components/ui/Checkbox'
import { Input } from '../components/ui/Input'
import {
  dietTestAnswerLabels,
  dietTestQuestions,
  dietTestSources,
  getDietTestResult,
} from '../data/dietTest'
import { valuationCreditNote, valuationPrice } from '../data/plans'
import { createDietTestPageStructuredData } from '../data/structuredData'
import {
  trackCTAClick,
  trackDietTestComplete,
  trackDietTestLead,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { integrations } from '../lib/integrations'
import { submitTestLead } from '../lib/submitTestLead'

/*
 * Test orientativo y gratuito. Para ver el resultado se pide el email (y el
 * WhatsApp, opcional); se guardan con las respuestas en Brevo, o en Formspree
 * de respaldo (api/test-lead.ts). A la analítica solo va el resultado, nunca
 * el contacto ni las respuestas.
 */
const questions = dietTestQuestions
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type FormErrors = { email?: string; whatsapp?: string }

function validate(email: string, whatsapp: string): FormErrors {
  const errors: FormErrors = {}
  if (!emailPattern.test(email.trim())) {
    errors.email = 'Escribe un email válido, por ejemplo nombre@gmail.com.'
  }
  if (whatsapp.trim() && whatsapp.replace(/\D/g, '').length < 9) {
    errors.whatsapp = 'Revisa el número (al menos 9 cifras) o déjalo en blanco.'
  }
  return errors
}

export function DietTestPage() {
  const [answers, setAnswers] = useState<boolean[]>([])
  const [unlocked, setUnlocked] = useState(false)
  const [email, setEmail] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [gotcha, setGotcha] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [emailSent, setEmailSent] = useState(false)

  const step = answers.length
  const isDone = step >= questions.length
  const yesCount = answers.filter(Boolean).length
  const result = isDone ? getDietTestResult(yesCount) : null
  const reasons = questions.filter((_, index) => answers[index])

  function answer(value: boolean) {
    const next = [...answers, value]
    setAnswers(next)
    if (next.length === questions.length) {
      trackCTAClick('Test completado', 'test alimentacion')
      trackDietTestComplete(getDietTestResult(next.filter(Boolean).length).title)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!result) return
    const nextErrors = validate(email, whatsapp)
    setErrors(nextErrors)
    if (nextErrors.email || nextErrors.whatsapp) return

    setStatus('sending')
    try {
      const { emailSent: sent } = await submitTestLead({
        _gotcha: gotcha,
        answers: questions
          .map((question, index) => `${dietTestAnswerLabels[question.key]}: ${answers[index] ? 'sí' : 'no'}`)
          .join(', '),
        email: email.trim(),
        marketingConsent,
        result: result.title,
        whatsapp: whatsapp.trim(),
        yesKeys: questions.filter((_, index) => answers[index]).map((question) => question.key),
      })
      setEmailSent(sent)
      trackDietTestLead(marketingConsent)
      setStatus('idle')
      setUnlocked(true)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <SEOHead
        canonicalPath="/test-alimentacion"
        description="Test gratuito de 1 minuto: siete preguntas basadas en guías veterinarias (WSAVA, AAHA) para saber si la alimentación de tu perro o gato merece una revisión."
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

                <div className="mt-6 min-h-[7rem]" key={step}>
                  <h2 className="text-[1.375rem] font-bold leading-snug text-vetkathia-text">
                    {questions[step].text}
                  </h2>
                  {questions[step].hint ? (
                    <p className="mt-2 text-sm leading-6 text-vetkathia-muted">
                      {questions[step].hint}
                    </p>
                  ) : null}
                </div>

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
            ) : result && !unlocked ? (
              <form noValidate onSubmit={handleSubmit}>
                <div className="flex items-center justify-between text-sm text-vetkathia-muted">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-vetkathia-text">
                    <Check className="h-4 w-4 text-vetkathia-primary-dark" aria-hidden="true" />
                    Test completado
                  </span>
                  <button
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1 font-semibold text-vetkathia-primary-dark hover:text-vetkathia-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                    onClick={() => setAnswers(answers.slice(0, -1))}
                    type="button"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Atrás
                  </button>
                </div>
                <h2 className="mt-4 text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text">
                  Tu resultado está listo
                </h2>
                <p className="mt-2 leading-7 text-vetkathia-text/85">
                  Déjanos tu email para verlo. Te lo enviamos también por email, con el porqué
                  de cada respuesta, y Kathia puede escribirte si tiene algo que comentarte.
                </p>

                <div className="mt-5 space-y-4">
                  <Input
                    autoComplete="email"
                    error={errors.email}
                    inputMode="email"
                    label="Email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nombre@gmail.com"
                    required
                    type="email"
                    value={email}
                  />
                  <Input
                    autoComplete="tel"
                    error={errors.whatsapp}
                    helpText="Opcional. Solo para comentarte el resultado si lo prefieres por ahí."
                    inputMode="tel"
                    label="WhatsApp (opcional)"
                    onChange={(event) => setWhatsapp(event.target.value)}
                    placeholder="600 000 000"
                    type="tel"
                    value={whatsapp}
                  />
                  {/* Campo trampa para bots: oculto a personas y lectores de pantalla. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="test-website">No rellenes este campo</label>
                    <input
                      autoComplete="off"
                      id="test-website"
                      name="_gotcha"
                      onChange={(event) => setGotcha(event.target.value)}
                      tabIndex={-1}
                      type="text"
                      value={gotcha}
                    />
                  </div>
                  <Checkbox
                    checked={marketingConsent}
                    label="Quiero recibir por email consejos de alimentación y novedades de VetKathia. Puedo darme de baja cuando quiera."
                    onChange={(event) => setMarketingConsent(event.target.checked)}
                  />
                </div>

                {status === 'error' ? (
                  <p
                    className="mt-4 rounded-2xl bg-vetkathia-cream px-4 py-3 text-sm font-medium leading-6 text-vetkathia-primary-dark"
                    role="alert"
                  >
                    No se ha podido guardar tu email. Inténtalo de nuevo en un momento.
                  </p>
                ) : null}

                <button
                  className="mt-5 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-vetkathia-primary-dark px-6 text-lg font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-vetkathia-text active:scale-[0.98] disabled:cursor-wait disabled:opacity-75 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                  disabled={status === 'sending'}
                  type="submit"
                >
                  {status === 'sending' ? (
                    <>
                      <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
                      Guardando…
                    </>
                  ) : (
                    <>
                      Ver mi resultado
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="mt-4 text-xs leading-5 text-vetkathia-muted">
                  Al pulsar «Ver mi resultado» aceptas que VetKathia (Kathia Sovero Silva
                  Santisteban) guarde tu email, tu WhatsApp si lo das y tus respuestas para
                  enviarte este resultado y escribirte sobre él. Los consejos por email solo si marcas la
                  casilla. Se guardan en Brevo, nuestro proveedor de email, o en Formspree. Puedes pedir que los
                  borremos en {integrations.contactEmail}. Más información en la{' '}
                  <Link
                    className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2 hover:text-vetkathia-text"
                    to="/privacidad"
                  >
                    política de privacidad
                  </Link>
                  .
                </p>
              </form>
            ) : result ? (
              <>
                <p className="text-sm font-semibold text-vetkathia-muted">Tu resultado</p>
                <h2 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text">
                  {result.title}
                </h2>
                <p className="mt-3 leading-7 text-vetkathia-text/85">{result.text}</p>
                {emailSent ? (
                  <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-vetkathia-muted">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-vetkathia-primary-dark" aria-hidden="true" />
                    Te hemos enviado este resultado a tu email. Si no lo ves, mira en spam o promociones.
                  </p>
                ) : null}

                {reasons.length > 0 ? (
                  <div className="mt-5">
                    <h3 className="font-bold text-vetkathia-text">Por qué lo decimos</h3>
                    <ul className="mt-2 space-y-3">
                      {reasons.map((reason) => (
                        <li className="flex gap-2.5 text-[0.9375rem] leading-6 text-vetkathia-text/85" key={reason.key}>
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vetkathia-primary-dark"
                          />
                          {reason.why}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <p className="mt-5 font-semibold text-vetkathia-text">
                  Valoración Nutricional: 60&nbsp;min por videollamada, {valuationPrice}.
                </p>

                <BookingButton
                  className="mt-4"
                  fullWidth
                  onClick={() => trackCTAClick('Reservar valoración inicial', 'test resultado')}
                  rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                  size="lg"
                >
                  Reservar valoración
                </BookingButton>
                <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                  {valuationCreditNote}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6">
                  <Link
                    className="inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
                    to="/planes"
                  >
                    Ver planes y precios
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
            Es orientativo: no sustituye la exploración de tu veterinario. Si los síntomas
            son repentinos o intensos, acude a tu veterinario o a urgencias.
          </p>

          <details className="mt-8 rounded-2xl border border-vetkathia-border bg-white/60 px-5 py-4">
            <summary className="cursor-pointer font-semibold text-vetkathia-text">
              En qué se basa este test
            </summary>
            <p className="mt-3 text-sm leading-6 text-vetkathia-text/85">
              Cada pregunta corresponde a un factor de riesgo nutricional que recogen las guías
              veterinarias. La WSAVA recomienda revisar la alimentación más a fondo cuando
              aparece cualquiera de ellos.
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-6">
              {dietTestSources.map((source) => (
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
        </div>
      </section>
    </>
  )
}
