import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import BackButton from './components/BackButton';
import HomePage from './pages/HomePage';

// Lazy load heavy pages for faster initial load
const LiveMapPage = lazy(() => import('./pages/LiveMapPage'));
const EmergencySOSPage = lazy(() => import('./pages/EmergencySOSPage'));
const HelplinePage = lazy(() => import('./pages/HelplinePage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const HealthcareFrame = lazy(() => import('./pages/HealthcareFrame'));
const Chatbot = lazy(() => import('./components/Chatbot'));

function LazyFallback() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    width: '40px', height: '40px', border: '3px solid #e2e8f0',
                    borderTopColor: '#10b981', borderRadius: '50%',
                    animation: 'spin 0.6s linear infinite', margin: '0 auto 16px'
                }} />
                <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Loading...</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        </div>
    );
}

export default function App() {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand/20 selection:text-brand">
            <Navbar />
            <ScrollToTop />
            <main>
                <AnimatePresence mode="sync">
                    <BackButton />
                    <Suspense fallback={<LazyFallback />}>
                        <Routes location={location} key={location.pathname}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/live-map" element={<LiveMapPage />} />
                            <Route path="/emergency" element={<EmergencySOSPage />} />
                            <Route path="/complaint" element={<HelplinePage />} />
                            <Route path="/blood-bank" element={<HealthcareFrame src="/blood-bank/index.html" title="Blood Bank Portal" />} />
                            <Route path="/healthcare" element={<HealthcareFrame src="/healthcare/index.html?screen=home" title="Healthcare Services" />} />
                            <Route path="/helpline" element={<HelplinePage />} />
                            <Route path="/broadcast" element={<HealthcareFrame src="/healthcare/index.html?screen=broadcast" title="City Broadcasts" />} />
                            <Route path="/profile" element={<ProfilePage />} />
                        </Routes>
                    </Suspense>
                </AnimatePresence>
            </main>

            {location.pathname !== '/blood-bank' && (
                <Suspense fallback={null}>
                    <Chatbot />
                </Suspense>
            )}
        </div>
    );
}
