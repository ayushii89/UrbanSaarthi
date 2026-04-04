import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, FileText, AlertTriangle, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';

const SLIDES = [
    '/slides/india_gate.png',
    '/slides/red_fort.jpg',
    '/slides/lotus_temple.webp'
];

export default function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { t } = useLang();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center pt-16 sm:pt-20 pb-12 sm:pb-16 overflow-hidden bg-slate-900">
            {/* Background Slideshow */}
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src={SLIDES[currentSlide]}
                        alt="Background slide"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 z-[1]" style={{
                background: 'linear-gradient(180deg, rgba(15,23,42,0.7) 0%, rgba(15,23,42,0.4) 40%, rgba(15,23,42,0.85) 100%)',
            }} />

            {/* Content */}
            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6">
                <div className="text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 sm:mb-8">
                            <span className="relative flex w-2.5 h-2.5">
                                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500" />
                            </span>
                            <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
                                AI-Powered Civic Platform
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.1] mb-4 sm:mb-6 tracking-tight" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                            <span className="font-bold block mb-1">{t('civicIntelligence')}</span>
                            <span className="relative inline-block">
                                <span className="relative z-10 text-white" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.8), 0 0 40px rgba(52,211,153,0.4)' }}>
                                    {t('aiPowered')}
                                </span>
                                <span className="absolute bottom-1 sm:bottom-2 left-0 w-full h-2 sm:h-3 bg-emerald-500/50 z-0 -rotate-[0.5deg]" />
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 font-semibold" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                            {t('heroSubtitle')}
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-center">
                            <Link
                                to="/community"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 no-underline text-sm sm:text-base hover:-translate-y-0.5 hover:shadow-xl active:scale-95 transition-all"
                            >
                                <span className="text-lg">👥</span>
                                Community Hub
                            </Link>
                            <Link
                                to="/portal/healthcare"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-br from-sky-500 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 no-underline text-sm sm:text-base hover:-translate-y-0.5 hover:shadow-xl active:scale-95 transition-all"
                            >
                                <HeartPulse className="w-5 h-5" />
                                {t('healthcareAI')}
                            </Link>
                            <Link
                                to="/complaints"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/40 no-underline text-sm sm:text-base hover:-translate-y-0.5 hover:shadow-xl active:scale-95 transition-all"
                            >
                                <span className="text-lg">✨</span>
                                {t('aiPoweredComplaint')}
                            </Link>
                        </div>

                        {/* Value Props */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-10 sm:mt-14"
                        >
                            {[
                                { icon: '📍', text: t('realtimeGps') },
                                { icon: '🚨', text: t('liveEmergencyEta') },
                                { icon: '🗺️', text: t('wardLevelInsights') },
                                { icon: '📱', text: t('worksOnAnyDevice') },
                            ].map(item => (
                                <div key={item.text} className="flex items-center gap-2">
                                    <span className="text-lg">{item.icon}</span>
                                    <span className="text-xs sm:text-sm font-semibold text-slate-200" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>{item.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
