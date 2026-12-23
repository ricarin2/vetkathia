import { CheckCircle2 } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Button, ChoiceGroup, Input } from '../components/ui'
import {
  getWithdrawalSummary,
  validateWithdrawal,
  withdrawalConfirmLabel,
  withdrawalDeclaration,
  type WithdrawalField,
  withdrawalLimits,
  withdrawalServices,
  type WithdrawalStatement,
} from '../data/withdrawal'
import { integrations } from '../lib/integrations'
import { submitWithdrawal, type WithdrawalReceipt } from '../lib/submitWithdrawal'

const emptyStatement: WithdrawalStatement = { contractDate: '', email: '', name: '', service: '' }

const headingClass =
  'font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text focus:outline-none sm:text-[3.25rem]'
const leadClass = 'mt-4 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8'
const linkClass =
  'font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2'

type Step = 'form' | 'review' | 'done'

const headings: Record<Step, string> = {
  done: 'Desistimiento recibido',
  form: 'Desistir del contrato',
  review: 'Revisa y confirma',
}

export function WithdrawalPage() {
  const [step, setStep] = useState<Step>('form')
  const [statement, setStatement] = useState(emptyStatement)
  const [errors, setErrors] = useState<Partial<Record<WithdrawalField, string>>>({})
  const [gotcha, setGotcha] = useState('')
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [receipt, setReceipt] = useState<WithdrawalReceipt | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const previousStep = useRef<Step>('form')

  // Al cambiar de paso se vuelve arriba y el foco va al título.
  useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step
    window.scrollTo({ behavior: 'instant', top: 0 })
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  const update = (field: WithdrawalField, value: string) => {
    setStatement((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleReview = (event: FormEvent) => {
    event.preventDefault()
    const clean = { ...statement, email: statement.email.trim(), name: statement.name.trim() }
    const nextErrors = validateWithdrawal(clean)
    setStatement(clean)
    setErrors(nextErrors)

    const firstError = (['name', 'email', 'service', 'contractDate'] as const).find(
      (field) => nextErrors[field],
    )
    if (firstError) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${firstError}"]`)?.focus()
      return
    }
    setFailed(false)
    setStep('review')
  }

  const handleConfirm = async () => {
    setSending(true)
    setFailed(false)
    try {
      setReceipt(await submitWithdrawal({ ...statement, _gotcha: gotcha }))
      setStep('done')
    } catch {
      setFailed(true)
    } finally {
      setSending(false)
    }
  }

  const contactLink = (
    <a className={linkClass} href={`mailto:${integrations.contactEmail}`}>
      {integrations.contactEmail}
    </a>
  )

  const summary = (
    <dl className="mt-6 border-t border-vetkathia-text/80">
      {[
        ...getWithdrawalSummary(statement),
        ...(receipt ? [{ label: 'Presentado el', value: receipt.submittedAt }] : []),
      ].map((row) => (
        <div className="border-b border-vetkathia-border py-3 sm:flex sm:gap-6" key={row.label}>
          <dt className="text-sm leading-6 text-vetkathia-muted sm:w-56 sm:shrink-0">{row.label}</dt>
          <dd className="min-w-0 break-words font-semibold leading-6 text-vetkathia-text">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  )

  return (
    <>
      <SEOHead
        canonicalPath="/desistir"
        description="Desiste en línea de tu contrato con VetKathia dentro del plazo legal de 14 días y recibe el acuse de recibo por email."
        noindex
        title="Desistir del contrato | VetKathia"
      />

      <section className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {step === 'done' ? (
            <CheckCircle2
              aria-hidden="true"
              className="mb-4 h-10 w-10 text-vetkathia-primary-dark"
            />
          ) : null}
          <h1 className={headingClass} ref={headingRef} tabIndex={-1}>
            {headings[step]}
          </h1>

          {/* Se oculta en vez de desmontarse para que «Corregir datos» conserve lo elegido. */}
          <div hidden={step !== 'form'}>
            <p className={leadClass}>
              Tienes 14 días naturales desde que reservas y pagas para desistir, sin dar
              motivos. Rellena estos datos, revísalos y confirma. Te enviamos el acuse de
              recibo por email.
            </p>

            <form className="mt-8 space-y-6" noValidate onSubmit={handleReview} ref={formRef}>
              <Input
                autoComplete="name"
                error={errors.name}
                label="Nombre y apellidos"
                maxLength={withdrawalLimits.name}
                name="name"
                onChange={(event) => update('name', event.target.value)}
                required
                value={statement.name}
              />
              <Input
                autoComplete="email"
                error={errors.email}
                helpText="Si puedes, el mismo que usaste al reservar. Ahí te enviamos el acuse de recibo."
                inputMode="email"
                label="Email"
                maxLength={withdrawalLimits.email}
                name="email"
                onChange={(event) => update('email', event.target.value)}
                required
                type="email"
                value={statement.email}
              />
              <ChoiceGroup
                error={errors.service}
                label="¿Qué contrataste?"
                name="service"
                onChange={(event) => update('service', event.target.value)}
                options={withdrawalServices.map((service) => ({ label: service, value: service }))}
                required
              />
              <Input
                error={errors.contractDate}
                helpText="Opcional. Nos ayuda a encontrar tu reserva."
                label="¿Qué día lo contrataste?"
                name="contractDate"
                onChange={(event) => update('contractDate', event.target.value)}
                type="date"
                value={statement.contractDate}
                wrapperClassName="sm:max-w-xs"
              />
              {/* Campo trampa para bots: oculto a personas y lectores de pantalla. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="withdrawal-website">No rellenes este campo</label>
                <input
                  autoComplete="off"
                  id="withdrawal-website"
                  name="_gotcha"
                  onChange={(event) => setGotcha(event.target.value)}
                  tabIndex={-1}
                  type="text"
                  value={gotcha}
                />
              </div>
              <Button className="w-full sm:w-auto" size="lg" type="submit">
                Revisar y continuar
              </Button>
            </form>

            <p className="mt-8 text-sm leading-6 text-vetkathia-muted">
              También puedes desistir escribiendo a {contactLink}. Qué se devuelve en cada caso
              está en las{' '}
              <Link className={linkClass} to="/condiciones#derecho-de-desistimiento">
                condiciones
              </Link>
              , y cómo tratamos tus datos, en{' '}
              <Link className={linkClass} to="/privacidad">
                privacidad
              </Link>
              .
            </p>
          </div>

          {step === 'review' ? (
            <>
              <p className={leadClass}>{withdrawalDeclaration}</p>
              {summary}

              {failed ? (
                <div
                  className="mt-6 rounded-2xl border border-vetkathia-primary-dark bg-white p-4 leading-7 text-vetkathia-text"
                  role="alert"
                >
                  <p className="font-semibold">No hemos podido confirmar el envío.</p>
                  <p className="mt-1">
                    No lo des por presentado. Vuelve a intentarlo o escribe a {contactLink} antes
                    de que acabe el plazo, con los datos de esta página: es igual de válido.
                  </p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button isLoading={sending} onClick={() => void handleConfirm()} size="lg">
                  {withdrawalConfirmLabel}
                </Button>
                <Button
                  disabled={sending}
                  onClick={() => setStep('form')}
                  size="lg"
                  variant="outline"
                >
                  Corregir datos
                </Button>
              </div>
            </>
          ) : null}

          {step === 'done' && receipt ? (
            <>
              <p className={leadClass}>
                {receipt.ackSent ? (
                  <>
                    Te hemos enviado el acuse de recibo a{' '}
                    <strong className="break-words">{statement.email}</strong>. Si no lo ves, mira en
                    spam.
                  </>
                ) : (
                  <>
                    Ha quedado registrado, pero no hemos podido enviarte el acuse por email. Guarda
                    una captura de esta página y escribe a {contactLink} para que te lo enviemos.
                  </>
                )}
              </p>
              {summary}
              <p className="mt-6 leading-7 text-vetkathia-text">
                Kathia te escribirá con el importe que te corresponde. La devolución se hace en un
                máximo de 14 días naturales, con el mismo medio de pago y sin gastos para ti.
              </p>
              <Button className="mt-8 w-full sm:w-auto" size="lg" to="/" variant="outline">
                Volver al inicio
              </Button>
            </>
          ) : null}
        </div>
      </section>
    </>
  )
}
