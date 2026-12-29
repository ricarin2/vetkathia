import {
  AlertTriangle,
  ClipboardList,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  House,
  PawPrint,
  ShieldCheck,
  Soup,
  Target,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import type { FieldErrors, FieldPath } from 'react-hook-form'
import { useForm, useWatch } from 'react-hook-form'

import {
  amountMethodOptions,
  caseConcernToMainReason,
  currentFoodOptions,
  homeOptions,
  mainReasonOptions,
  mealTimeOptions,
  nextSteps,
  noSymptomsOption,
  symptomOptions,
  yesNoOptions,
} from '../data/assessment'
import { defaultPhoneCountry } from '../data/phoneCountries'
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
import { bookedServices, getBookedService, getBookedServiceKey } from '../lib/planCheckout'
import { SEOHead } from '../components/common/SEOHead'
import {
  Badge,
  Button,
  Card,
  Checkbox,
  ChoiceGroup,
  Container,
  Input,
  PhoneInput,
  Section,
  Textarea,
} from '../components/ui'
import { BookingButton } from '../components/common/BookingButton'

const baseDefaultValues: AssessmentFormValues = {
  additionalComments: '',
  activity: '',
  activityTime: '',
  activityType: '',
  amountMethod: '',
  birthDate: '',
  controlsAmount: '',
  currentFoodOther: '',
  foodBrand: '',
  hasDiagnosis: '',
  hasMedication: '',
  home: '',
  homeOther: '',
  idealWeight: '',
  knowsIdealWeight: '',
  livesWithAnimals: '',
  mealsPerDay: '',
  microchip: '',
  otherAnimals: '',
  recentBloodworkDetails: '',
  sex: '',
  treats: '',
  mealTimes: [],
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
  phoneCountry: defaultPhoneCountry,
  privacyAccepted: false,
  recentBloodwork: '',
  checkoutPlan: '',
  selectedPlan: '',
  species: '',
  stripeSessionId: '',
  symptomDetails: {},
  symptoms: [],
  urgencyAccepted: false,
  weight: '',
}

const speciesOptions = [
  { label: 'Perro', value: 'perro' },
  { label: 'Gato', value: 'gato' },
]

const sexOptions = ['Macho', 'Hembra']

type FormStep = {
  description: string
  fields: FieldPath<AssessmentFormValues>[]
  icon: LucideIcon
  title: string
}

const formSteps: FormStep[] = [
  {
    description: 'Datos básicos de contacto.',
    fields: ['name', 'email', 'phone'],
    icon: UserRound,
    title: 'Tus datos',
  },
  {
    description: 'Datos del animal, dónde vive y qué actividad hace.',
    fields: ['species', 'petName', 'age', 'weight'],
    icon: PawPrint,
    title: 'Tu animal',
  },
  {
    description: 'Qué come ahora y qué te gustaría conseguir.',
    fields: ['currentFood', 'mainReason', 'objective'],
    icon: Target,
    title: 'Alimentación',
  },
  {
    description: 'Salud, medicación y síntomas.',
    fields: ['hasDiagnosis', 'hasMedication', 'recentBloodwork'],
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
  const bookedService = getBookedService(searchParams.get('plan'))
  const selectedPlan = bookedService?.key ?? null
  const selectedPlanLabel = bookedService?.name ?? ''
  // plan=valuation no se da por hecho: ha sido el enlace común de todos los eventos de
  // Cal.com, así que la persona marca lo que reservó. Los demás enlaces lo traen marcado.
  const knownService = selectedPlan === 'valuation' ? '' : selectedPlanLabel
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
    control,
    formState: { errors, isDirty, isSubmitSuccessful, isSubmitting },
    getFieldState,
    getValues,
    handleSubmit,
    register,
    setError,
    setValue,
    trigger,
  } = useForm<AssessmentFormValues>({
    defaultValues: {
      ...baseDefaultValues,
      ...attributionValues,
      ...caseSelectorDefaults,
      calendlyScheduled,
      checkoutPlan: selectedPlan ?? '',
      objective: knownService,
      selectedPlan: selectedPlan ?? '',
      stripeSessionId: '',
    },
    resolver: assessmentResolver,
  })

  const answers = useWatch({ control })
  const progressRef = useRef<HTMLDivElement>(null)
  const shouldScrollToStep = useRef(false)

  const goToStep = (step: number) => {
    shouldScrollToStep.current = true
    setCurrentStep(step)
  }

  // Al cambiar de paso, vuelve al principio del cuestionario (no al de la página).
  useEffect(() => {
    if (!shouldScrollToStep.current) return

    shouldScrollToStep.current = false
    progressRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
    progressRef.current?.focus({ preventScroll: true })
  }, [currentStep])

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

  // Aviso del navegador si se sale con datos sin enviar (el cuestionario tiene 5 pasos).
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

  // Los pasos se validan con `trigger`, que no vuelve a validar al escribir:
  // sin esto el aviso rojo sigue ahí con el campo ya relleno.
  const handleFormChange = (event: FormEvent<HTMLFormElement>) => {
    handleFormStart()

    const { name } = event.target as HTMLInputElement
    if (name) clearErrors(name as FieldPath<AssessmentFormValues>)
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
      goToStep(Math.min(currentStep + 1, formSteps.length - 1))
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
    goToStep(Math.min(currentStep + 1, formSteps.length - 1))
  }

  const handlePreviousStep = () => {
    goToStep(Math.max(currentStep - 1, 0))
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

  const symptomsField = register('symptoms', {
    // «Ninguno relevante» y los síntomas se excluyen entre sí.
    onChange: (event: { target: HTMLInputElement }) => {
      const { checked, value } = event.target
      if (!checked) return

      setValue(
        'symptoms',
        value === noSymptomsOption
          ? [noSymptomsOption]
          : (getValues('symptoms') ?? []).filter((item) => item !== noSymptomsOption),
      )
    },
  })

  const onSubmit = handleSubmit(async (formValues, event) => {
    // El plan que cuenta es el que la persona marca, no el del enlace.
    const values = {
      ...formValues,
      selectedPlan: getBookedServiceKey(formValues.objective) || formValues.selectedPlan,
    }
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
        planKey: values.selectedPlan,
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
        `/gracias?questionnaire=sent&plan=${values.selectedPlan}`,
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
              <div className="scroll-mt-3 outline-none" ref={progressRef} tabIndex={-1}>
                <ProcessBar currentStep={currentStep} />
              </div>
              <div className="mt-5" />
              <form
                        aria-label="Cuestionario nutricional"
                className="space-y-4 sm:space-y-5"
                id="formulario-valoracion"
                noValidate
                onChangeCapture={handleFormChange}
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
                  <FormSection
                    description="Para poder responderte. Los campos con * son obligatorios."
                    icon={UserRound}
                    title="Tus datos"
                  >
                    <div className="grid gap-5 md:grid-cols-2">
                      <Input
                        disabled={isSubmitting}
                        error={errors.name?.message}
                        label="Nombre"
                        autoComplete="name"
                        required
                        {...register('name')}
                      />
                      <Input
                        disabled={isSubmitting}
                        error={errors.email?.message}
                        label="Email"
                        autoComplete="email"
                        spellCheck={false}
                        type="email"
                        required
                        {...register('email')}
                      />
                      <PhoneInput
                        country={answers.phoneCountry}
                        countryProps={register('phoneCountry')}
                        disabled={isSubmitting}
                        error={errors.phone?.message}
                        inputProps={register('phone')}
                        label="Teléfono"
                        required
                      />
                      <Input
                        disabled={isSubmitting}
                        label="País / ciudad (opcional)"
                        autoComplete="address-level2"
                        {...register('cityCountry')}
                      />
                    </div>
                  </FormSection>
                ) : null}

                {currentStep === 1 ? (
                  <>
                    <FormSection
                      description="Los campos con * son obligatorios. Si no tienes un dato exacto, puedes indicar una cifra aproximada."
                      icon={PawPrint}
                      title="Datos del animal"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <ChoiceGroup
                          disabled={isSubmitting}
                          error={errors.species?.message}
                          label="Especie"
                          options={speciesOptions}
                          required
                          {...register('species')}
                        />
                        <Input
                          disabled={isSubmitting}
                          error={errors.petName?.message}
                          label="Nombre del animal"
                          autoComplete="off"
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
                          label="Fecha de nacimiento, si la sabes"
                          className="min-w-0 appearance-none"
                          type="date"
                          {...register('birthDate')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="Sexo"
                          options={sexOptions}
                          {...register('sex')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Está castrado o esterilizado?"
                          options={yesNoOptions}
                          {...register('neutered')}
                        />
                        <Input
                          disabled={isSubmitting}
                          label="Raza"
                          {...register('breed')}
                        />
                        <Input
                          disabled={isSubmitting}
                          label="Número de microchip (opcional)"
                          autoComplete="off"
                          inputMode="numeric"
                          {...register('microchip')}
                        />
                        <Input
                          disabled={isSubmitting}
                          error={errors.weight?.message}
                          label="Peso aproximado (kg)"
                          inputMode="decimal"
                          placeholder="p. ej. 12,5"
                          required
                          {...register('weight')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Sabes cuál es su peso ideal?"
                          options={yesNoOptions}
                          {...register('knowsIdealWeight')}
                        />
                        {answers.knowsIdealWeight === 'sí' ? (
                          <Input
                            disabled={isSubmitting}
                            label="Peso ideal (kg)"
                            inputMode="decimal"
                            {...register('idealWeight')}
                          />
                        ) : null}
                      </div>
                    </FormSection>

                    <FormSection
                      description="Dónde vive, con quién y cuánto se mueve."
                      icon={House}
                      title="Su día a día"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Dónde vive?"
                          options={homeOptions}
                          wrapperClassName="md:col-span-2"
                          {...register('home')}
                        />
                        {answers.home === 'Otro' ? (
                          <Input
                            disabled={isSubmitting}
                            label="Cuéntame dónde vive"
                            wrapperClassName="md:col-span-2"
                            {...register('homeOther')}
                          />
                        ) : null}
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Convive con otros animales?"
                          options={yesNoOptions}
                          {...register('livesWithAnimals')}
                        />
                        {answers.livesWithAnimals === 'sí' ? (
                          <Input
                            disabled={isSubmitting}
                            label="¿Cuáles?"
                            {...register('otherAnimals')}
                          />
                        ) : null}
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Hace actividad física?"
                          options={yesNoOptions}
                          wrapperClassName="md:col-span-2"
                          {...register('activity')}
                        />
                        {answers.activity === 'sí' ? (
                          <>
                            <Input
                              disabled={isSubmitting}
                              label="¿Cuánto tiempo de ejercicio?"
                              {...register('activityTime')}
                            />
                            <Input
                              disabled={isSubmitting}
                              label="¿Qué tipo de ejercicio?"
                              {...register('activityType')}
                            />
                          </>
                        ) : null}
                      </div>
                    </FormSection>
                  </>
                ) : null}

                {currentStep === 2 ? (
                  <>
                    <FormSection
                      description="Los campos con * son obligatorios."
                      icon={Soup}
                      title="Qué come ahora"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <ChoiceGroup
                          disabled={isSubmitting}
                          error={errors.currentFood?.message}
                          label="Alimentación actual"
                          options={currentFoodOptions}
                          wrapperClassName="md:col-span-2"
                          required
                          {...register('currentFood')}
                        />
                        {answers.currentFood === 'Otra' ? (
                          <Input
                            disabled={isSubmitting}
                            label="¿Qué come?"
                            wrapperClassName="md:col-span-2"
                            {...register('currentFoodOther')}
                          />
                        ) : null}
                        <Input
                          disabled={isSubmitting}
                          label="¿Qué marca?"
                          {...register('foodBrand')}
                        />
                        <Input
                          disabled={isSubmitting}
                          label="¿Cuántas comidas hace al día?"
                          inputMode="numeric"
                          {...register('mealsPerDay')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Cuándo le das de comer?"
                          options={mealTimeOptions}
                          helpText="Puedes marcar varias."
                          multiple
                          wrapperClassName="md:col-span-2"
                          {...register('mealTimes')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Controlas la cantidad de comida?"
                          options={yesNoOptions}
                          {...register('controlsAmount')}
                        />
                        {answers.controlsAmount === 'sí' ? (
                          <ChoiceGroup
                            disabled={isSubmitting}
                            label="¿Cómo lo haces?"
                            options={amountMethodOptions}
                            {...register('amountMethod')}
                          />
                        ) : null}
                        <Input
                          disabled={isSubmitting}
                          label="¿Qué tipo de premios le das?"
                          wrapperClassName="md:col-span-2"
                          {...register('treats')}
                        />
                      </div>
                    </FormSection>

                    <FormSection
                      description="Lo que has reservado y el motivo principal de la consulta."
                      icon={Target}
                      title="Qué buscas"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <ChoiceGroup
                          disabled={isSubmitting}
                          error={errors.mainReason?.message}
                          label="Motivo principal"
                          options={mainReasonOptions}
                          wrapperClassName="md:col-span-2"
                          required
                          {...register('mainReason')}
                        />
                        <ChoiceGroup
                          disabled={isSubmitting}
                          error={errors.objective?.message}
                          label="¿Qué has reservado?"
                          options={bookedServices.map(({ name }) => name)}
                          wrapperClassName="md:col-span-2"
                          required
                          {...register('objective')}
                        />
                      </div>
                    </FormSection>
                  </>
                ) : null}

                {currentStep === 3 ? (
                  <>
                    <FormSection
                      description="Los campos con * son obligatorios. Los detalles puedes dejarlos vacíos si no los tienes."
                      icon={HeartPulse}
                      title="Salud"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Tiene patologías diagnosticadas?"
                        error={errors.hasDiagnosis?.message}
                        required
                          options={yesNoOptions}
                          wrapperClassName="md:col-span-2"
                          {...register('hasDiagnosis')}
                        />
                        {answers.hasDiagnosis === 'sí' ? (
                          <Textarea
                            disabled={isSubmitting}
                            label="¿Cuáles?"
                            rows={3}
                            wrapperClassName="md:col-span-2"
                            {...register('diagnosticConditions')}
                          />
                        ) : null}
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Toma medicación actualmente?"
                        error={errors.hasMedication?.message}
                        required
                          options={yesNoOptions}
                          wrapperClassName="md:col-span-2"
                          {...register('hasMedication')}
                        />
                        {answers.hasMedication === 'sí' ? (
                          <Textarea
                            disabled={isSubmitting}
                            label="¿Cuál?"
                            rows={3}
                            wrapperClassName="md:col-span-2"
                            {...register('medication')}
                          />
                        ) : null}
                        <ChoiceGroup
                          disabled={isSubmitting}
                          label="¿Le han hecho alguna prueba diagnóstica reciente?"
                        error={errors.recentBloodwork?.message}
                        required
                          options={yesNoOptions}
                          wrapperClassName="md:col-span-2"
                          {...register('recentBloodwork')}
                        />
                        {answers.recentBloodwork === 'sí' ? (
                          <Textarea
                            disabled={isSubmitting}
                            label="¿Cuál?"
                            rows={3}
                            wrapperClassName="md:col-span-2"
                            {...register('recentBloodworkDetails')}
                          />
                        ) : null}
                        <p className="text-sm leading-6 text-vetkathia-muted md:col-span-2">
                          Si tienes análisis o informes, envíamelos después por email a
                          hola@vetkathia.com. Aquí no hace falta adjuntarlos.
                        </p>
                      </div>
                    </FormSection>

                    <FormSection
                      description="Marca solo lo que hayas notado."
                      icon={ClipboardList}
                      title="Cambios y síntomas"
                    >
                      <div className="grid gap-5 md:grid-cols-2">
                        <fieldset className="min-w-0 md:col-span-2">
                          <legend className="text-sm font-semibold text-vetkathia-text">
                            ¿Has notado algo de esto?
                          </legend>
                          <div className="mt-4 grid items-start gap-3 sm:grid-cols-2">
                            {symptomOptions.map(({ hint, id, label }) => (
                              <div className="grid gap-2" key={id}>
                                <Checkbox
                                  disabled={isSubmitting}
                                  label={
                                    <>
                                      {label}
                                      {hint ? (
                                        <span className="block text-vetkathia-muted">{hint}</span>
                                      ) : null}
                                    </>
                                  }
                                  value={label}
                                  {...symptomsField}
                                />
                                {label !== noSymptomsOption && answers.symptoms?.includes(label) ? (
                                  <Input
                                    aria-label={`${label}: cuéntame más`}
                                    disabled={isSubmitting}
                                    placeholder="Cuéntame más (opcional)"
                                    {...register(`symptomDetails.${id}`)}
                                  />
                                ) : null}
                              </div>
                            ))}
                          </div>
                        </fieldset>
                        <Textarea
                          disabled={isSubmitting}
                          label="Comentarios adicionales"
                          rows={5}
                          wrapperClassName="md:col-span-2"
                          {...register('additionalComments')}
                        />
                      </div>
                    </FormSection>
                  </>
                ) : null}

                {currentStep === 4 ? (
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
                              target="_blank"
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
                      // Claves distintas: si React reutiliza el botón, el clic en
                      // «Continuar» acaba enviando el formulario.
                      key="next"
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
                      key="submit"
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
                        {knownService ? `Tu reserva: ${knownService}` : 'Tu reserva'}
                      </h2>
                      <p className="mt-3 leading-7 text-vetkathia-muted">
                        Este cuestionario se rellena después de reservar, para preparar
                        la videollamada. Kathia comprobará tu reserva antes de revisar
                        el caso.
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
      <ol className="grid grid-cols-5 gap-1.5">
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
              <span className="sr-only text-xs font-semibold leading-tight text-vetkathia-muted sm:not-sr-only">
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
