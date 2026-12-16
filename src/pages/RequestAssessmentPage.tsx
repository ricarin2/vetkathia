import {
  AlertTriangle,
  ClipboardList,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  PawPrint,
  ShieldCheck,
  Target,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import type { FieldErrors, FieldPath } from 'react-hook-form'
import { useForm } from 'react-hook-form'

import {
  caseConcernToMainReason,
  currentFoodOptions,
  mainReasonOptions,
  nextSteps,
  objectiveOptions,
  symptomOptions,
} from '../data/assessment'
import {
  type AssessmentFormValues,
  assessmentResolver,
} from '../lib/assessmentSchema'
import {
  trackCTAClick,
  trackFormStart,
  trackQuestionnaireStepCompleted,
  trackQuestionnaireSubmitError,
  trackLead,
  trackQuestionnaireSubmitSuccess,
  trackBookingReturn,
  trackQuestionnaireView,
} from '../lib/analytics'
import { submitAssessment } from '../lib/submitAssessment'
import { getTrafficAttribution } from '../lib/trafficAttribution'
import { getIntegrationStatus, integrations } from '../lib/integrations'
import { getSelectedPlan, planLabels, type PlanKey } from '../lib/planCheckout'
import { SEOHead } from '../components/common/SEOHead'
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Input,
  Section,
  Select,
  Textarea,
} from '../components/ui'
import { BookingButton } from '../components/common/BookingButton'

const baseDefaultValues: AssessmentFormValues = {
  additionalComments: '',
  age: '',
  breed: '',
  calendlyScheduled: false,
  cityCountry: '',
  currentFood: '',
  diagnosticConditions: '',
  email: '',
  mainReason: '',
  medication: '',
  name: '',
  neutered: '',
  objective: '',
  petName: '',
  phone: '',
  privacyAccepted: false,
  recentBloodwork: '',
  checkoutPlan: '',
  selectedPlan: '',
  species: '',
  stripeSessionId: '',
  symptoms: [],
  urgencyAccepted: false,
  weight: '',
}

type FormStep = {
  description: string
  fields: FieldPath<AssessmentFormValues>[]
  icon: LucideIcon
  title: string
}

const formSteps: FormStep[] = [
  {
    description: 'Datos básicos de contacto y del animal.',
    fields: [
      'name',
      'email',
      'phone',
      'species',
      'petName',
      'age',
      'weight',
    ],
    icon: UserRound,
    title: 'Tutor y animal',
  },
  {
    description: 'Qué come ahora y qué te gustaría conseguir.',
    fields: ['currentFood', 'mainReason', 'objective'],
    icon: Target,
    title: 'Alimentación',
  },
  {
    description: 'Información opcional de salud, medicación y síntomas.',
    fields: [],
    icon: HeartPulse,
    title: 'Salud',
  },
  {
    description: 'Avisos veterinarios, privacidad y envío.',
    fields: ['privacyAccepted', 'urgencyAccepted'],
    icon: ShieldCheck,
    title: 'Enviar',
  },
]

const formFieldOrder: FieldPath<AssessmentFormValues>[] = formSteps.flatMap(
  (step) => step.fields,
)

function getCaseSelectorDefaults(searchParams: URLSearchParams) {
  const species = searchParams.get('especie')?.trim().toLowerCase()
  const concern = searchParams.get('preocupacion')?.trim() ?? ''

  return {
    mainReason: caseConcernToMainReason[concern] ?? '',
    species: species === 'perro' || species === 'gato' ? species : '',
  } satisfies Partial<AssessmentFormValues>
}

function getObjectiveForPlan(plan: PlanKey | null) {
  if (plan === 'valuation') return 'Valoración inicial'
  if (plan === 'personalized') return 'Plan personalizado'
  if (plan === 'accompaniment') return 'Plan con acompañamiento'

  return ''
}

function getStepIndexForField(field: string) {
  const stepIndex = formSteps.findIndex((step) =>
    step.fields.includes(field as FieldPath<AssessmentFormValues>),
  )

  return stepIndex >= 0 ? stepIndex : 0
}

function scrollAndFocusField(field: string) {
  window.setTimeout(() => {
    const fieldElement = document.querySelector<HTMLElement>(
      `[name="${field}"]`,
    )

    fieldElement?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    fieldElement?.focus({ preventScroll: true })
  }, 80)
}

export function RequestAssessmentPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const queryPlan = getSelectedPlan(searchParams.get('plan'))
  const selectedPlan = queryPlan ? 'valuation' : null
  const selectedPlanLabel = selectedPlan ? planLabels[selectedPlan] : ''
  const canUseDevBypass = import.meta.env.DEV
  const hasCalComReturn = searchParams.get('source') === 'calcom'
  const calendlyScheduled = false
  const shouldRequireBookingFirst =
    Boolean(selectedPlan) &&
    integrations.requirePaymentBeforeForm &&
    !hasCalComReturn &&
    !canUseDevBypass
  const integrationStatus = getIntegrationStatus()
  const showFormEndpointWarning = !integrationStatus.formConfigured
  const isFormEndpointMissing = !integrationStatus.canAcceptQuestionnaires
  const [currentStep, setCurrentStep] = useState(0)
  const currentFormStep = formSteps[currentStep]
  const hasTrackedFormStart = useRef(false)
  // Antispam: momento de la primera interacción con el formulario.
  const [formStartedAt, setFormStartedAt] = useState(0)
  const attributionValues = useMemo(() => getTrafficAttribution(), [])
  const caseSelectorDefaults = useMemo(
    () => getCaseSelectorDefaults(searchParams),
    [searchParams],
  )
  const {
    clearErrors,
    formState: { errors, isDirty, isSubmitSuccessful, isSubmitting },
    getFieldState,
    handleSubmit,
    register,
    setError,
    trigger,
  } = useForm<AssessmentFormValues>({
    defaultValues: {
      ...baseDefaultValues,
      ...attributionValues,
      ...caseSelectorDefaults,
      calendlyScheduled,
      checkoutPlan: selectedPlan ?? '',
      objective: getObjectiveForPlan(selectedPlan),
      selectedPlan: selectedPlan ?? '',
      stripeSessionId: '',
    },
    resolver: assessmentResolver,
  })

  useEffect(() => {
    trackQuestionnaireView({
      hasCheckoutSession: hasCalComReturn,
      paymentRequired: integrations.requirePaymentBeforeForm,
      planKey: selectedPlan ?? undefined,
      planName: selectedPlanLabel || undefined,
    })
  }, [hasCalComReturn, selectedPlan, selectedPlanLabel])

  useEffect(() => {
    if (hasCalComReturn) trackBookingReturn(selectedPlanLabel || 'Valoración Nutricional')
  }, [hasCalComReturn, selectedPlanLabel])

  // Aviso del navegador si se sale con datos sin enviar (el cuestionario tiene 4 pasos).
  useEffect(() => {
    if (!isDirty || isSubmitSuccessful) return

    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault()
    }

    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty, isSubmitSuccessful])

  const handleFormStart = () => {
    if (hasTrackedFormStart.current) return

    hasTrackedFormStart.current = true
    setFormStartedAt(Date.now())
    trackFormStart(attributionValues)
  }

  const focusFirstStepError = (fields: FieldPath<AssessmentFormValues>[]) => {
    const firstInvalidField = fields.find((field) => getFieldState(field).invalid)

    if (firstInvalidField) scrollAndFocusField(firstInvalidField)
  }

  const handleNextStep = async () => {
    handleFormStart()

    if (!currentFormStep.fields.length) {
      trackQuestionnaireStepCompleted({
        planKey: selectedPlan ?? undefined,
        step: currentFormStep.title,
        stepIndex: currentStep + 1,
      })
      setCurrentStep((step) => Math.min(step + 1, formSteps.length - 1))
      return
    }

    const isValid = await trigger(currentFormStep.fields, { shouldFocus: false })

    if (!isValid) {
      focusFirstStepError(currentFormStep.fields)
      return
    }

    clearErrors(currentFormStep.fields)
    trackQuestionnaireStepCompleted({
      planKey: selectedPlan ?? undefined,
      step: currentFormStep.title,
      stepIndex: currentStep + 1,
    })
    setCurrentStep((step) => Math.min(step + 1, formSteps.length - 1))
  }

  const handlePreviousStep = () => {
    setCurrentStep((step) => Math.max(step - 1, 0))
  }

  const handleInvalidSubmit = (
    submitErrors: FieldErrors<AssessmentFormValues>,
  ) => {
    const firstInvalidField = formFieldOrder.find(
      (field) => submitErrors[field as keyof AssessmentFormValues],
    )

    if (!firstInvalidField) return

    setCurrentStep(getStepIndexForField(firstInvalidField))
    scrollAndFocusField(firstInvalidField)
  }

  const onSubmit = handleSubmit(async (values, event) => {
    const honeypot = event?.target instanceof HTMLFormElement
      ? String(new FormData(event.target).get('_gotcha') ?? '')
      : ''

    try {
      await submitAssessment(values, { honeypot, startedAt: formStartedAt })
      trackLead({ selectedPlan: values.selectedPlan })
      trackQuestionnaireSubmitSuccess({
        calendlyScheduled: values.calendlyScheduled,
        current_path: values.current_path,
        fbclid: values.fbclid,
        first_touch_landing_page: values.first_touch_landing_page,
        first_touch_referrer: values.first_touch_referrer,
        first_touch_timestamp: values.first_touch_timestamp,
        gbraid: values.gbraid,
        gclid: values.gclid,
        landing_page: values.landing_page,
        last_touch_landing_page: values.last_touch_landing_page,
        last_touch_timestamp: values.last_touch_timestamp,
        msclkid: values.msclkid,
        planKey: selectedPlan ?? values.selectedPlan,
        referrer: values.referrer,
        selectedPlan: values.selectedPlan,
        stripeSessionId: values.stripeSessionId,
        ttclid: values.ttclid,
        utm_campaign: values.utm_campaign,
        utm_content: values.utm_content,
        utm_id: values.utm_id,
        utm_medium: values.utm_medium,
        utm_source: values.utm_source,
        utm_term: values.utm_term,
        wbraid: values.wbraid,
      })
      // El estado de navegación es la prueba de envío: entrar a /gracias
      // directamente no muestra un falso "recibido".
      navigate(
        `/gracias?questionnaire=sent&plan=${selectedPlan ?? values.selectedPlan}`,
        { state: { questionnaireSent: true } },
      )
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No he podido enviar el cuestionario ahora mismo. Revisa tu conexión e inténtalo de nuevo.'

      trackQuestionnaireSubmitError({
        message,
        planKey: selectedPlan ?? undefined,
      })
      setError('root', {
        message,
        type: 'submit',
      })
    }
  }, handleInvalidSubmit)

  return (
    <>
      <SEOHead
        canonicalPath="/solicitar-valoracion"
        description="Cuestionario nutricional para preparar el servicio contratado de nutrición veterinaria."
        noindex
        title="Cuestionario nutricional | VetKathia"
      />

      <section className="px-5 pb-6 pt-8 sm:px-8 sm:pt-12 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.25rem]">
            Cuestionario nutricional
          </h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85">
            Complétalo al menos 24&nbsp;horas antes de tu videocita. No hace falta
            tener todos los datos exactos.
          </p>
        </div>
      </section>

      {shouldRequireBookingFirst ? (
        <Section className="pt-0">
          <Container size="md">
            <Card className="text-center" tone="highlight">
              <Badge tone="soft">Reserva y pago previos</Badge>
              <h2 className="mx-auto mt-5 max-w-2xl font-sans text-3xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-4xl">
                Primero reserva tu valoración inicial
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
                Reserva y completa el pago de la valoración en Cal.com para
                acceder al cuestionario posterior a la cita.
              </p>
              <BookingButton
                className="mt-7"
                onClick={() =>
                  trackCTAClick('Reservar valoración inicial', 'cuestionario reserva previa')
                }
              >
                Reservar valoración inicial
              </BookingButton>
            </Card>
          </Container>
        </Section>
      ) : !selectedPlan ? (
        <Section className="pt-0">
          <Container size="md">
            <Card className="text-center" tone="highlight">
              <Badge tone="soft">Primero elige un plan</Badge>
              <h2 className="mx-auto mt-5 max-w-2xl font-sans text-3xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-4xl">
                Primero reserva una valoración inicial
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
                El cuestionario se completa después de reservar y pagar la
                valoración nutricional inicial.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  onClick={() =>
                  trackCTAClick('Reservar valoración inicial', 'cuestionario sin reserva')
                  }
                  to="/planes"
                >
                  Reservar valoración inicial
                </Button>
              </div>
            </Card>
          </Container>
        </Section>
      ) : (

	      <Section className="pt-0">
	        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(19rem,0.82fr)] lg:items-start">
	          <div className="grid gap-6">
            {canUseDevBypass && integrations.requirePaymentBeforeForm && !hasCalComReturn ? (
                <p className="mt-4 rounded-2xl border border-vetkathia-border bg-vetkathia-surface/70 px-4 py-3 text-sm font-semibold leading-6 text-vetkathia-primary-dark">
                  Modo desarrollo: el cuestionario permite continuar sin una
                  reserva de Cal.com.
                </p>
              ) : null}

            <Card className="border-vetkathia-border/80 bg-white/94 p-3 shadow-soft sm:p-5">
              <ProcessBar currentStep={currentStep} />
              <div className="mt-5" />
              <form
	                aria-label="Cuestionario nutricional"
                className="space-y-4 sm:space-y-5"
                id="formulario-valoracion"
                noValidate
                onChangeCapture={handleFormStart}
                onFocusCapture={handleFormStart}
                onSubmit={onSubmit}
              >
                {/* Campo trampa para bots (Formspree descarta el envío si
                    llega relleno). Oculto a personas, lectores de pantalla y
                    autocompletado; va fuera de react-hook-form. */}
                <div aria-hidden="true" style={{ display: 'none' }}>
                  <label>
                    No rellenes este campo
                    <input
                      autoComplete="off"
                      defaultValue=""
                      name="_gotcha"
                      tabIndex={-1}
                      type="text"
                    />
                  </label>
                </div>
                <input type="hidden" {...register('utm_source')} />
                <input type="hidden" {...register('utm_medium')} />
                <input type="hidden" {...register('utm_campaign')} />
                <input type="hidden" {...register('utm_content')} />
                <input type="hidden" {...register('utm_id')} />
                <input type="hidden" {...register('utm_term')} />
                <input type="hidden" {...register('gclid')} />
                <input type="hidden" {...register('gbraid')} />
                <input type="hidden" {...register('wbraid')} />
                <input type="hidden" {...register('fbclid')} />
                <input type="hidden" {...register('ttclid')} />
                <input type="hidden" {...register('msclkid')} />
                <input type="hidden" {...register('referrer')} />
	                <input type="hidden" {...register('landing_page')} />
	                <input type="hidden" {...register('current_path')} />
                <input
                  type="hidden"
                  {...register('first_touch_landing_page')}
                />
                <input type="hidden" {...register('first_touch_referrer')} />
                <input type="hidden" {...register('first_touch_timestamp')} />
                <input
                  type="hidden"
                  {...register('last_touch_landing_page')}
                />
                <input type="hidden" {...register('last_touch_timestamp')} />
	                <input type="hidden" {...register('selectedPlan')} />
                <input
                  type="hidden"
                  value={calendlyScheduled ? 'true' : 'false'}
                  {...register('calendlyScheduled')}
                />
                <input type="hidden" {...register('checkoutPlan')} />
                <input type="hidden" {...register('stripeSessionId')} />

                {currentStep === 0 ? (
                  <>
                    <FormSection
                      description="Datos básicos para poder responderte y ubicar el caso."
                      icon={UserRound}
                      title="Tus datos"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <Input
                          autoComplete="name"
                          disabled={isSubmitting}
                          error={errors.name?.message}
                          label="Nombre"
                          required
                          {...register('name')}
                        />
                        <Input
                          autoComplete="email"
                          disabled={isSubmitting}
                          error={errors.email?.message}
                          label="Email"
                          required
                          spellCheck={false}
                          type="email"
                          {...register('email')}
                        />
                        <Input
                          autoComplete="tel"
                          disabled={isSubmitting}
                          error={errors.phone?.message}
                          inputMode="tel"
                          label="Teléfono / WhatsApp"
                          required
                          type="tel"
                          {...register('phone')}
                        />
                        <Input
                          autoComplete="address-level2"
                          disabled={isSubmitting}
                          error={errors.cityCountry?.message}
                          label="País / ciudad (opcional)"
                          {...register('cityCountry')}
                        />
                      </div>
                    </FormSection>

                    <FormSection
                      description="Si no tienes un dato exacto, puedes indicar una cifra aproximada."
                      icon={PawPrint}
                      title="Datos del animal"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <Select
                          disabled={isSubmitting}
                          error={errors.species?.message}
                          label="Especie"
                          required
                          {...register('species')}
                        >
                          <option value="">Selecciona una opción</option>
                          <option value="perro">Perro</option>
                          <option value="gato">Gato</option>
                        </Select>
                        <Input
                          disabled={isSubmitting}
                          error={errors.petName?.message}
                          autoComplete="off"
                          label="Nombre del animal"
                          required
                          {...register('petName')}
                        />
                        <Input
                          disabled={isSubmitting}
                          error={errors.age?.message}
                          label="Edad aproximada"
                          placeholder="p. ej. 9 años o 6 meses"
                          required
                          {...register('age')}
                        />
                        <Input
                          disabled={isSubmitting}
                          error={errors.weight?.message}
                          inputMode="decimal"
                          label="Peso aproximado (kg)"
                          placeholder="p. ej. 12,5"
                          required
                          {...register('weight')}
                        />
                        <Input
                          disabled={isSubmitting}
                          label="Raza"
                          {...register('breed')}
                        />
                        <Select
                          disabled={isSubmitting}
                          label="Esterilizado"
                          {...register('neutered')}
                        >
                          <option value="">No especificado</option>
                          <option value="sí">Sí</option>
                          <option value="no">No</option>
                        </Select>
                      </div>
                    </FormSection>
                  </>
                ) : null}

                {currentStep === 1 ? (
	                  <FormSection
	                    description="El objetivo queda asociado al plan elegido. Puedes matizarlo con el motivo principal."
                    icon={Target}
                    title="Alimentación y objetivo"
                  >
                    <div className="grid gap-5 md:grid-cols-2">
                      <Select
                        disabled={isSubmitting}
                        error={errors.currentFood?.message}
                        label="Alimentación actual"
                        required
                        {...register('currentFood')}
                      >
                        <option value="">Selecciona una opción</option>
                        {currentFoodOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </Select>
                      <Select
                        disabled={isSubmitting}
                        error={errors.mainReason?.message}
                        label="Motivo principal"
                        required
                        {...register('mainReason')}
                      >
                        <option value="">Selecciona una opción</option>
                        {mainReasonOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </Select>
                      <Select
                        disabled={isSubmitting}
                        error={errors.objective?.message}
                        label="Qué te gustaría conseguir"
                        required
                        wrapperClassName="md:col-span-2"
                        {...register('objective')}
                      >
                        <option value="">Selecciona una opción</option>
                        {objectiveOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </Select>
                    </div>
                  </FormSection>
                ) : null}

                {currentStep === 2 ? (
                  <FormSection
                    description="Campos opcionales. Si no aplica o no tienes esa información, puedes dejarlo vacío."
                    icon={HeartPulse}
                    title="Salud y síntomas"
                  >
                    <div className="grid gap-5 md:grid-cols-2">
                      <Textarea
                        disabled={isSubmitting}
                        label="Problemas de salud diagnosticados"
                        rows={4}
                        {...register('diagnosticConditions')}
                      />
                      <Textarea
                        disabled={isSubmitting}
                        label="Medicación"
                        rows={4}
                        {...register('medication')}
                      />
                      <Select
                        disabled={isSubmitting}
                        label="Analíticas o análisis recientes"
                        {...register('recentBloodwork')}
                      >
                        <option value="">No especificado</option>
                        <option value="sí">Sí</option>
                        <option value="no">No</option>
                      </Select>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                      Si tienes análisis o informes, envíamelos después por email a
                      hola@vetkathia.com o por WhatsApp. Aquí no hace falta adjuntarlos.
                    </p>

                    <fieldset className="mt-6">
                      <legend className="text-sm font-semibold text-vetkathia-text">
                        Síntomas
                      </legend>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {symptomOptions.map((symptom) => (
                          <Checkbox
                            disabled={isSubmitting}
                            key={symptom}
                            label={symptom}
                            value={symptom}
                            {...register('symptoms')}
                          />
                        ))}
                      </div>
                    </fieldset>

                    <Textarea
                      disabled={isSubmitting}
                      label="Comentarios adicionales"
                      rows={5}
                      wrapperClassName="mt-6"
                      {...register('additionalComments')}
                    />
                  </FormSection>
                ) : null}

                {currentStep === 3 ? (
	                  <FormSection
	                    description="Revisión legal y aviso veterinario antes de enviar el cuestionario."
                    icon={ShieldCheck}
                    title="Consentimientos"
                  >
                    <div className="rounded-3xl border border-vetkathia-primary/30 bg-vetkathia-surface p-4 sm:p-5">
                      <div className="flex gap-3">
                        <AlertTriangle
                          className="mt-1 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-6 text-vetkathia-text">
                          Este formulario no sustituye una consulta veterinaria
                          urgente. Si tu animal está decaído, no come, vomita de
                          forma persistente, tiene diarrea intensa, dificultad
                          respiratoria o cualquier síntoma grave, contacta con
                          tu veterinario habitual o un servicio de urgencias.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-3xl border border-vetkathia-border bg-white/78 p-4">
                      <div className="flex gap-3">
                        <CreditCard
                          className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                          aria-hidden="true"
	                        />
	                        <p className="text-sm leading-6 text-vetkathia-muted">
	                          Este cuestionario corresponde al servicio
                            contratado. La información de salud del animal se
                            usará para preparar el servicio contratado.
	                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      <Checkbox
                        disabled={isSubmitting}
                        error={errors.privacyAccepted?.message}
                        label={
                          <>
                            Acepto la{' '}
                            <Link
                              className="font-semibold text-vetkathia-primary-dark underline-offset-4 hover:underline"
                              to="/privacidad"
                            >
                              política de privacidad
                            </Link>
                            . Entiendo que la información de salud del animal
                            se usará para preparar el servicio contratado.
                          </>
                        }
                        required
                        {...register('privacyAccepted')}
                      />
                      <Checkbox
                        disabled={isSubmitting}
                        error={errors.urgencyAccepted?.message}
                        label={
                          <>
                            Entiendo el{' '}
                            <Link
                              className="font-semibold text-vetkathia-primary-dark underline-offset-4 hover:underline"
                              to="/condiciones#no-urgencias-veterinarias"
                            >
                              aviso de urgencias
                            </Link>{' '}
                            y que este formulario no sustituye una consulta
                            veterinaria urgente.
                          </>
                        }
                        required
                        {...register('urgencyAccepted')}
                      />
                    </div>
                  </FormSection>
                ) : null}

                {errors.root?.message ? (
                  <div role="alert" className="rounded-2xl border border-vetkathia-primary/30 bg-vetkathia-surface px-4 py-3 text-sm font-medium text-vetkathia-primary-dark">
                    {errors.root.message}
                  </div>
                ) : null}

                {showFormEndpointWarning && currentStep === formSteps.length - 1 ? (
                  <div
                    className="rounded-2xl bg-vetkathia-surface px-4 py-3 text-sm leading-6 text-vetkathia-text"
                    role="status"
                  >
                    {import.meta.env.DEV ? (
                      'Modo desarrollo: el formulario no está conectado. Puedes revisar la pantalla sin enviar datos reales.'
                    ) : (
                      <>
                        Ahora mismo no puedo recibir el cuestionario por aquí. No se
                        ha enviado nada.
                        {integrations.contactEmail ? (
                          <>
                            {' '}Escríbeme a{' '}
                            <a
                              className="font-semibold text-vetkathia-primary-dark underline underline-offset-2"
                              href={`mailto:${integrations.contactEmail}`}
                            >
                              {integrations.contactEmail}
                            </a>{' '}
                            y te lo mando por otra vía.
                          </>
                        ) : null}
                      </>
                    )}
                  </div>
                ) : null}

                <div className="flex flex-col-reverse gap-3 border-t border-vetkathia-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    disabled={currentStep === 0 || isSubmitting}
                    leftIcon={<ChevronLeft className="h-5 w-5" aria-hidden="true" />}
                    onClick={handlePreviousStep}
                    type="button"
                    variant="outline"
                  >
                    Volver
                  </Button>

                  {currentStep < formSteps.length - 1 ? (
                    <Button
                      className="sm:w-auto"
                      fullWidth
                      onClick={handleNextStep}
                      rightIcon={
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      }
                      type="button"
                    >
                      Continuar
                    </Button>
                  ) : (
                    <Button
                      className="sm:w-auto"
                      fullWidth
                      disabled={isFormEndpointMissing || isSubmitting}
                      isLoading={isSubmitting}
                      size="lg"
                      type="submit"
                    >
	                      Enviar cuestionario nutricional
                    </Button>
                  )}
                </div>
              </form>
            </Card>
          </div>

          <aside className="grid gap-4 lg:gap-5">
            <Card className="border-vetkathia-primary/35 bg-white/94 p-5 shadow-soft sm:p-6" tone="highlight">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-vetkathia-border bg-vetkathia-surface text-vetkathia-primary-dark">
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-vetkathia-primary-dark">
                    Guía del proceso
                  </p>
	                  <h2 className="mt-2 font-sans text-2xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text">
	                    Después de enviar
                  </h2>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {nextSteps.map((step, index) => (
                  <div
                    className="flex gap-3 rounded-[1.25rem] border border-vetkathia-border/70 bg-vetkathia-background/65 px-3 py-3"
                    key={step}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-vetkathia-primary-dark">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-vetkathia-muted">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="border-vetkathia-border/75 bg-white/90 shadow-card ring-1 ring-vetkathia-border/35">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-vetkathia-border bg-vetkathia-surface text-vetkathia-primary-dark">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </span>
	              <h2 className="mt-4 font-sans text-xl font-semibold leading-tight text-vetkathia-text">
	                Valoración inicial reservada
	              </h2>
	              <p className="mt-3 leading-7 text-vetkathia-muted">
	                Estás completando el cuestionario posterior a la reserva de
	                tu videocita de valoración. Kathia validará manualmente la
	                reserva antes de revisar el caso.
	              </p>
            </Card>
          </aside>
        </Container>
      </Section>
      )}
    </>
  )
}

function ProcessBar({ currentStep }: { currentStep: number }) {
  return (
    <div
      aria-label="Progreso del cuestionario"
      className="rounded-[1.35rem] border border-vetkathia-border/75 bg-vetkathia-background/72 px-3 py-3 sm:px-4"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-vetkathia-text">
          Paso {currentStep + 1} de {formSteps.length}
        </p>
        <p className="text-sm font-semibold text-vetkathia-primary-dark">
          {formSteps[currentStep].title}
        </p>
      </div>
      <div
        className="mb-4 h-2 overflow-hidden rounded-full bg-white ring-1 ring-vetkathia-border"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-vetkathia-primary transition-[width] duration-[380ms] ease-out"
          style={{ width: `${((currentStep + 1) / formSteps.length) * 100}%` }}
        />
      </div>
      <ol className="grid grid-cols-4 gap-1.5">
        {formSteps.map((step, index) => {
          const isCurrent = index === currentStep
          const isComplete = index < currentStep

          return (
            <li
              className="flex flex-col items-center gap-2 text-center"
              key={step.title}
            >
              <span
                aria-current={isCurrent ? 'step' : undefined}
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${
                  isCurrent || isComplete
                    ? 'border-vetkathia-primary-dark bg-vetkathia-primary-dark text-white'
                    : 'border-vetkathia-border bg-white text-vetkathia-primary-dark'
                }`}
              >
                {index + 1}
              </span>
              <span className="text-[0.68rem] font-semibold leading-tight text-vetkathia-muted min-[390px]:text-xs">
                {step.title}
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function FormSection({
  children,
  description,
  icon: Icon,
  title,
}: {
  children: ReactNode
  description: string
  icon: LucideIcon
  title: string
}) {
  return (
    <section className="rounded-[1.55rem] border border-vetkathia-border/70 bg-vetkathia-background/72 p-4 shadow-none ring-1 ring-white/75 sm:p-5">
      <div className="mb-5 flex gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-vetkathia-border bg-vetkathia-background text-vetkathia-primary-dark">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-sans text-xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-2xl">
            {title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-vetkathia-muted sm:text-base sm:leading-7">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  )
}
