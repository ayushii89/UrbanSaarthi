import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export default function SOSDispatching({ selectedService, countdown }) {
    const { isDark } = useTheme();
    if (!selectedService) return null;

    const bgStyle = isDark
        ? { background: `radial-gradient(circle at center, ${selectedService.accentLight}15 0%, #0f172a 70%)` }
        : { background: `radial-gradient(circle at center, ${selectedService.accentLight} 0%, white 70%)` };

    return (
        <motion.div
            key="dispatching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-[calc(100vh-8rem)] flex items-center justify-center flex-col gap-10 py-16 text-center"
            style={bgStyle}
        >
            {/* Pulsing rings */}
            <div className="relative w-48 h-48 flex items-center justify-center">
                {[0, 1, 2].map(i => (
                    <div 
                        key={i} 
                        className="absolute inset-0 rounded-full border-2 animate-[sos-dispatch_2s_ease-out_infinite]"
                        style={{ 
                            borderColor: selectedService.accent, 
                            opacity: 0.3,
                            animationDelay: `${i * 0.6}s` 
                        }} 
                    />
                ))}
                <div className={`w-24 h-24 rounded-full bg-linear-to-br ${selectedService.gradient} flex items-center justify-center text-5xl shadow-2xl transition-transform duration-300 scale-110`} style={{ boxShadow: `0 12px 40px ${selectedService.accentGlow}` }}>
                    {selectedService.emoji}
                </div>
            </div>

            <div className="text-center px-6">
                <h2 className={`text-3xl font-black mb-2 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Dispatching {selectedService.label}…
                </h2>
                <p className={`text-lg font-semibold max-w-sm mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Locating nearest unit & computing optimal route to your GPS coordinate.
                </p>
            </div>

            {/* Countdown */}
            <div className={`w-16 h-16 rounded-full bg-linear-to-br ${selectedService.gradient} flex items-center justify-center text-white text-3xl font-black shadow-xl`} style={{ boxShadow: `0 8px 24px ${selectedService.accentGlow}` }}>
                {countdown}
            </div>

            
        </motion.div>
    );
}

