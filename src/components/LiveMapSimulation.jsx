import { motion } from 'framer-motion';

const vehicles = [
    { emoji: '🚛', label: 'Garbage Van', cls: 'vehicle-1', left: '15%', top: '30%', count: 342, bg: 'bg-amber-50', border: 'border-amber-200' },
    { emoji: '🚑', label: 'Ambulance', cls: 'vehicle-2', left: '60%', top: '50%', count: 87, bg: 'bg-rose-50', border: 'border-rose-200' },
    { emoji: '🚓', label: 'Police', cls: 'vehicle-3', left: '35%', top: '65%', count: 156, bg: 'bg-sky-50', border: 'border-sky-200' },
    { emoji: '🚒', label: 'Fire Brigade', cls: 'vehicle-4', left: '75%', top: '25%', count: 45, bg: 'bg-red-50', border: 'border-red-200' },
];

export default function LiveMapSimulation() {
    return (
        <section id="livemap" className="py-24 lg:py-32 bg-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/5 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-brand/10 text-brand font-bold text-sm mb-4">Real-time Visibility</span>
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Live Vehicle{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Tracking</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        Monitor civic service vehicles dynamically across the city. Absolute transparency, zero guesswork.
                    </p>
                </motion.div>

                {/* Map Canvas */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className="relative rounded-3xl border border-slate-200 overflow-hidden bg-slate-50 shadow-2xl shadow-slate-200/50"
                    style={{ height: '480px' }}
                >
                    {/* Grid Background */}
                    <div className="absolute inset-0 grid-bg" />

                    {/* Central glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand/10 rounded-full blur-[80px]" />

                    {/* City label */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                        <p className="text-slate-900/[0.03] text-7xl sm:text-9xl font-black uppercase tracking-widest select-none">METRO</p>
                    </div>

                    {/* Vehicles */}
                    {vehicles.map((v) => (
                        <div
                            key={v.label}
                            className={`absolute ${v.cls} transition-transform`}
                            style={{ left: v.left, top: v.top }}
                        >
                            {/* Pulse ring */}
                            <div className="absolute inset-0 flex items-center justify-center -z-10">
                                <div className="w-12 h-12 rounded-full bg-brand/30 animate-pulse-ring" />
                            </div>
                            <div className={`relative z-10 w-14 h-14 rounded-2xl ${v.bg} border ${v.border} flex items-center justify-center text-3xl shadow-lg cursor-default hover:scale-110 transition-transform`} title={v.label}>
                                {v.emoji}
                            </div>
                        </div>
                    ))}

                    {/* Map overlays */}
                    <div className="absolute top-6 left-6 glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand"></span>
                        </span>
                        <span className="text-sm text-slate-800 font-bold">GPS Active</span>
                    </div>
                    <div className="absolute bottom-6 right-6 glass-card rounded-xl px-5 py-3 shadow-lg">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Zone</span>
                        <p className="text-slate-800 font-black text-lg">Central Division</p>
                    </div>
                </motion.div>

                {/* Stats bar below map */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {vehicles.map((v) => (
                        <div key={v.label} className="bg-white border border-slate-100 shadow-sm hover:shadow-md rounded-2xl p-5 flex items-center gap-4 transition-all group">
                            <div className={`w-12 h-12 rounded-xl ${v.bg} border ${v.border} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                                {v.emoji}
                            </div>
                            <div>
                                <p className="text-slate-900 font-black text-xl">{v.count}</p>
                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{v.label}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
