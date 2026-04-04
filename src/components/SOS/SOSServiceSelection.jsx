import { motion } from 'framer-motion';
import { Phone, Clock, AlertTriangle, Shield } from 'lucide-react';
import { SERVICES } from '../../utils/sosUtils';

export default function SOSServiceSelection({ onDispatch }) {
    return (
        <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Hero Section */}
            <section className="relative pt-32 pb-12 bg-linear-to-br from-red-50 via-white to-orange-50">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white shadow-lg shadow-red-500/10 mb-8 border border-red-100">
                            <span className="relative flex w-2.5 h-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                            </span>
                            <span className="text-[10px] font-black text-red-900 tracking-widest uppercase">
                                Emergency Response System
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-light text-slate-900 mb-6 tracking-tight">
                            Emergency{' '}
                            <span className="font-extrabold bg-linear-to-br from-red-500 to-orange-500 bg-clip-text text-transparent">SOS</span>
                        </h1>
                        <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                            Tap a service below to dispatch emergency help to your GPS location with live tracking, real-time ETA, and road-level routing.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Service Grid */}
            <section className="pb-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {SERVICES.map((s, i) => (
                            <motion.div
                                key={s.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.6 }}
                            >
                                <div
                                    onClick={() => onDispatch(s)}
                                    className="group relative bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2"
                                >
                                    <div className={`h-1.5 bg-linear-to-r ${s.gradient}`} />
                                    
                                    <div className="p-8 pt-10">
                                        <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform shadow-inner" style={{ backgroundColor: s.accentLight }}>
                                            {s.emoji}
                                        </div>

                                        <h3 className="text-2xl font-black text-slate-900 mb-2">{s.label}</h3>
                                        <p className="text-sm text-slate-500 leading-relaxed mb-6 h-12 overflow-hidden">
                                            {s.description}
                                        </p>

                                        <div className="flex gap-4 mb-8">
                                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
                                                <Phone className="w-3.5 h-3.5 text-slate-400" />
                                                <span className="text-xs font-black text-slate-800 tracking-wider">CALL {s.number}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
                                                <Clock className="w-3.5 h-3.5 text-slate-400" />
                                                <span className="text-xs font-bold text-slate-500">{s.responseTime}</span>
                                            </div>
                                        </div>

                                        <button className={`w-full py-4 bg-linear-to-br ${s.gradient} text-white font-black text-xs uppercase tracking-widest rounded-2xl border-none cursor-pointer flex items-center justify-center gap-2 transition-all shadow-lg group-hover:scale-[1.02] active:scale-95`}>
                                            <AlertTriangle className="w-4 h-4" />
                                            Send SOS Alert
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-center mt-12"
                    >
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[13px]">
                            <Shield className="w-5 h-5 text-emerald-500" />
                            Your GPS location is shared only with emergency responders
                        </div>
                    </motion.div>
                </div>
            </section>
        </motion.div>
    );
}
