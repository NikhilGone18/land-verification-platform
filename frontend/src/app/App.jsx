import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "../components/common/Loader";

const LandingPage = lazy(() => import("../pages/LandingPage"));
const LandVerificationPage = lazy(() => import("../pages/LandVerificationPage"));
const ContractorListingPage = lazy(() => import("../pages/ContractorListingPage"));
const ContractorProfilePage = lazy(() => import("../pages/ContractorProfilePage"));
const AuthPage = lazy(() => import("../pages/AuthPage"));
const DashboardPage = lazy(() => import("../pages/DashboardPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const App = () => {
  return (
    <Suspense fallback={<div className="section-shell flex min-h-screen items-center justify-center"><Loader label="Loading experience" /></div>}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/land-verification" element={<LandVerificationPage />} />
        <Route path="/contractors" element={<ContractorListingPage />} />
        <Route path="/contractors/:id" element={<ContractorProfilePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default App;
