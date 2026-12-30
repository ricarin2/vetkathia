import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { MainLayout } from '../components/layout'
import type { GuideSlug } from '../data/guides'
import { HomePage } from '../pages/HomePage'

// La home se carga con el bundle principal; el resto de páginas se descargan
// solo cuando se visitan.
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const CasesPage = lazy(() =>
  import('../pages/CasesPage').then((m) => ({ default: m.CasesPage })),
)
const CheckoutPage = lazy(() =>
  import('../pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
)
const DietTestPage = lazy(() =>
  import('../pages/DietTestPage').then((m) => ({ default: m.DietTestPage })),
)
const FaqPage = lazy(() =>
  import('../pages/FaqPage').then((m) => ({ default: m.FaqPage })),
)
const GuidesPage = lazy(() =>
  import('../pages/GuidesPage').then((m) => ({ default: m.GuidesPage })),
)

/** Cada guía descarga solo su texto. */
function lazyGuide(slug: GuideSlug, loadContent: () => Promise<{ default: string }>) {
  return lazy(async () => {
    const [{ GuidePage }, { default: content }] = await Promise.all([
      import('../pages/GuidePage'),
      loadContent(),
    ])
    return { default: () => <GuidePage content={content} slug={slug} /> }
  })
}

const FoodTransitionGuide = lazyGuide(
  'pienso-a-comida-natural',
  () => import('../content/guias/pienso-a-comida-natural.md?raw'),
)
const SeniorDogGuide = lazyGuide(
  'alimentar-perro-senior',
  () => import('../content/guias/alimentar-perro-senior.md?raw'),
)
const HomemadeFoodGuide = lazyGuide(
  'comida-casera-perros',
  () => import('../content/guias/comida-casera-perros.md?raw'),
)
const LegalPage = lazy(() =>
  import('../pages/LegalPage').then((m) => ({ default: m.LegalPage })),
)
const NotFoundPage = lazy(() =>
  import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)
const PetAgePage = lazy(() =>
  import('../pages/PetAgePage').then((m) => ({ default: m.PetAgePage })),
)
const PlansPage = lazy(() =>
  import('../pages/PlansPage').then((m) => ({ default: m.PlansPage })),
)
const RequestAssessmentPage = lazy(() =>
  import('../pages/RequestAssessmentPage').then((m) => ({
    default: m.RequestAssessmentPage,
  })),
)
const ThanksPage = lazy(() =>
  import('../pages/ThanksPage').then((m) => ({ default: m.ThanksPage })),
)
const WithdrawalPage = lazy(() =>
  import('../pages/WithdrawalPage').then((m) => ({ default: m.WithdrawalPage })),
)

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/planes" element={<PlansPage />} />
        <Route
          path="/solicitar-valoracion"
          element={<RequestAssessmentPage />}
        />
        <Route path="/contratar" element={<CheckoutPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route
          path="/pago-completado"
          element={<Navigate replace to="/contratar?plan=valuation" />}
        />
        <Route
          path="/pago-cancelado"
          element={<Navigate replace to="/contratar?plan=valuation" />}
        />
        <Route path="/gracias" element={<ThanksPage />} />
        <Route path="/sobre-mi" element={<AboutPage />} />
        <Route path="/casos" element={<CasesPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/test-alimentacion" element={<DietTestPage />} />
        <Route path="/calculadora-edad-perro-gato" element={<PetAgePage />} />
        <Route path="/guias" element={<GuidesPage />} />
        <Route path="/guias/pienso-a-comida-natural" element={<FoodTransitionGuide />} />
        <Route path="/guias/alimentar-perro-senior" element={<SeniorDogGuide />} />
        <Route path="/guias/comida-casera-perros" element={<HomemadeFoodGuide />} />
        <Route path="/aviso-legal" element={<LegalPage page="legalNotice" />} />
        <Route path="/privacidad" element={<LegalPage page="privacy" />} />
        <Route path="/cookies" element={<LegalPage page="cookies" />} />
        <Route path="/condiciones" element={<LegalPage page="terms" />} />
        <Route path="/desistir" element={<WithdrawalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
