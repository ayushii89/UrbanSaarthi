import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import TopInfoBar from './components/TopInfoBar';
import ScrollToTop from './components/ScrollToTop';
import FloatingProfile from './components/FloatingProfile';
import SaarthiAI from './components/SaarthiAI';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import HealthcareFrame from './pages/HealthcareFrame';

// Lazy load heavy pages for faster initial load
const LiveMapPage = lazy(() => import('./pages/LiveMapPage'));
const EmergencySOSPage = lazy(() => import('./pages/EmergencySOSPage'));
const HelplinePage = lazy(() => import('./pages/HelplinePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const ComplaintsPage = lazy(() => import('./pages/ComplaintsPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));

function LazyFallback() {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
        }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid #e2e8f0',
                    borderTopColor: '#10b981',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite',
                    margin: '0 auto 1rem',
                }} />
                <p style={{
                    color: '#94a3b8',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                }}>Loading...</p>
            </div>
        </div>
    );
}

function ProtectedRoute({ children }) {
    const isAuth = sessionStorage.getItem('urbansaarthi_citizen') !== null;
    return isAuth ? children : <Navigate to="/profile" replace />;
}

// Pages that use the iframe don't need a footer
const IFRAME_PATHS = ['/portal/healthcare', '/portal/broadcast'];

export default function App() {
    const location = useLocation();
    const isIframePage = IFRAME_PATHS.includes(location.pathname);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand/20 selection:text-brand">
            {/* Sticky header group — TopInfoBar + Navbar stick together */}
            <div className="sticky top-0 z-50">
                <TopInfoBar />
                <Navbar />
            </div>

            <ScrollToTop />
            <main>
                <Suspense fallback={<LazyFallback />}>
                    <Routes location={location}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/live-map" element={<ProtectedRoute><LiveMapPage /></ProtectedRoute>} />
                        <Route path="/emergency" element={<EmergencySOSPage />} />
                        <Route path="/portal/healthcare" element={<ProtectedRoute><HealthcareFrame src="/healthcare/index.html?screen=home" title="Healthcare Services" /></ProtectedRoute>} />
                        <Route path="/helpline" element={<HelplinePage />} />
                        <Route path="/portal/broadcast" element={<ProtectedRoute><HealthcareFrame src="/healthcare/index.html?screen=broadcast" title="City Broadcasts" /></ProtectedRoute>} />
                        <Route path="/complaints" element={<ProtectedRoute><ComplaintsPage /></ProtectedRoute>} />
                        <Route path="/community" element={<ProtectedRoute><CommunityPage /></ProtectedRoute>} />
                        <Route path="/profile" element={<ProfilePage />} />
                    </Routes>
                </Suspense>
            </main>

            {/* Footer — shown on all pages except iframe pages */}
            {!isIframePage && <Footer />}

            <SaarthiAI />
        </div>
    );
}
