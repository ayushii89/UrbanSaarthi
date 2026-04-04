import { motion } from 'framer-motion';
import { AlertTriangle, Phone } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const HOTLINES = [
    { label: 'Police', number: '112', color: 'from-blue-500 to-blue-600', ring: 'ring-blue-500/30' },
    { label: 'Ambulance', number: '108', color: 'from-red-500 to-red-600', ring: 'ring-red-500/30' },
    { label: 'Fire Brigade', number: '101', color: 'from-orange-500 to-orange-600', ring: 'ring-orange-500/30' },
    { label: 'Women Helpline', number: '1091', color: 'from-pink-500 to-pink-600', ring: 'ring-pink-500/30' },
];

export default function SOSIdle({ onStart }) {
    const { isDark } = useTheme();

    const pageBg = isDark ? 'bg-slate-900' : 'bg-slate-50';
    const headingColor = isDark ? 'text-white' : 'text-slate-900';
    const subtitleColor = isDark ? 'text-slate-400' : 'text-slate-500';
    const cardBg = isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200';
    const labelColor = isDark ? 'text-slate-400' : 'text-slate-500';
    const numColor = isDark ? 'text-white' : 'text-slate-900';

    return (
        <motion.div
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className={`min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center text-center px-4 z-10 py-12 ${pageBg}`}
        >
            <h1 className={`text-4xl md:text-5xl font-black mb-3 tracking-tighter ${headingColor}`}>
                UrbanSaarthi <span className="text-red-500">Emergency</span>
            </h1>
            <p className={`text-base max-w-md mx-auto mb-10 font-medium leading-relaxed ${subtitleColor}`}>
                Tap the button below to instantly request emergency civic services to your exact GPS location.
            </p>

            <div className="relative w-80 h-80 flex items-center justify-center mb-12">
                {[0, 1, 2].map(i => (
                    <div key={i} className="absolute inset-0 rounded-full bg-red-500/20 animate-[sos-pulse_2.5s_ease-out_infinite]" style={{ animationDelay: `${i * 0.8}s` }} />
                ))}
                <button
                    onClick={onStart}
                    className="relative z-10 w-56 h-56 rounded-full bg-linear-to-br from-red-500 to-red-600 text-white border-12 border-white/80 cursor-pointer shadow-[0_20px_50px_rgba(239,68,68,0.5),inset_0_4px_12px_rgba(255,255,255,0.4)] flex flex-col items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 uppercase font-black tracking-widest text-3xl"
                >
                    <AlertTriangle className="w-16 h-16" strokeWidth={2.5} />
                    SOS
                </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl w-full">
                {HOTLINES.map(h => (
                    <a
                        key={h.number}
                        href={`tel:${h.number}`}
                        className={`group backdrop-blur-sm border p-5 rounded-2xl flex flex-col items-center gap-2 hover:-translate-y-1 hover:shadow-lg transition-all no-underline ring-2 ${h.ring} ${cardBg}`}
                    >
                        <div className={`w-10 h-10 rounded-full bg-linear-to-br ${h.color} flex items-center justify-center shadow-md`}>
                            <Phone className="w-4 h-4 text-white" />
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${labelColor}`}>{h.label}</span>
                        <span className={`text-3xl font-black tracking-tight ${numColor}`}>{h.number}</span>
                    </a>
                ))}
            </div>

            
        </motion.div>
    );
}


