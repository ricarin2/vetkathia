import { lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { MainLayout } from '../components/layout'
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
