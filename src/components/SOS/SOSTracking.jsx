import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, MapPin, Clock, Phone, X, Shield } from 'lucide-react';
import SOSMap from './SOSMap';

export default function SOSTracking({ 
    selectedService, 
    onCancel, 
    destination, 
    vehiclePos, 
    routePath, 
    waypointIdx, 
    routeInfo, 
    progress, 
    arrived 
}) {
    return (
        <motion.div
            key="tracking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-24 pb-12 px-4 md:px-6 max-w-7xl mx-auto"
        >
            <div className="flex flex-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onCancel} 
                        className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-900 transition-all hover:bg-slate-50"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl ${selectedService.accentLight} border border-slate-200/20 shadow-xs ring-2 ring-slate-200/10`}>
                        <span className="text-xl">{selectedService.emoji}</span>
                        <span className={`text-sm font-black uppercase tracking-widest`} style={{ color: selectedService.accent }}>
                            {selectedService.label} EN ROUTE
                        </span>
                    </div>
                </div>
                {arrived && (
                    <motion.div 
                        initial={{ scale: 0.8 }} 
                        animate={{ scale: 1 }} 
                        className="px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/50 flex items-center gap-2"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <span className="text-[13px] font-black uppercase tracking-widest">Arrived</span>
                    </motion.div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Map Area */}
                <div className="lg:col-span-8">
                    <SOSMap 
                        destination={destination}
                        vehiclePos={vehiclePos}
                        selectedService={selectedService}
                        routePath={routePath}
                        waypointIdx={waypointIdx}
                        routeInfo={routeInfo}
                    />
                </div>

                {/* Info & Status Area */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    {/* Status Card */}
                    <div className={`rounded-3xl p-8 bg-linear-to-br ${selectedService.gradient} text-white shadow-2xl relative overflow-hidden transition-all duration-500`} style={{ boxShadow: `0 20px 40px ${selectedService.accentGlow}` }}>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner">
                                    {selectedService.emoji}
                                </div>
                                <div>
                                    <h4 className="text-2xl font-black m-0 leading-tight tracking-tight">{selectedService.label} Unit</h4>
                                    <p className="text-white/80 text-[13px] font-bold tracking-wide m-0">
                                        {arrived ? 'Has arrived at location!' : 'Dispatched to your GPS location'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-xs text-center">
                                    <MapPin className="w-4 h-4 mx-auto mb-2 opacity-70" />
                                    <div className="text-2xl font-black leading-none">{routeInfo?.distM ?? '—'} <span className="text-xs opacity-60 font-medium">m</span></div>
                                    <div className="text-[10px] font-black uppercase tracking-tighter mt-1.5 opacity-60">Distance</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shadow-xs text-center">
                                    <Clock className="w-4 h-4 mx-auto mb-2 opacity-70" />
                                    <div className="text-2xl font-black leading-none">{routeInfo?.durationMin ?? '—'} <span className="text-xs opacity-60 font-medium">min</span></div>
                                    <div className="text-[10px] font-black uppercase tracking-tighter mt-1.5 opacity-60">ETA</div>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="space-y-2">
                                <div className="flex justify-between text-[11px] font-black uppercase tracking-widest opacity-90">
                                    <span>Route Progress</span>
                                    <span>{progress}%</span>
                                </div>
                                <div className="h-2.5 bg-black/10 rounded-full overflow-hidden border border-white/5 p-0.5">
                                    <motion.div 
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        className="h-full bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.5)]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Background Decoration */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
                    </div>

                    {/* Calling & Emergency Info */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/40">
                        <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Emergency Direct Dial</h4>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl shadow-inner border border-slate-100" style={{ backgroundColor: selectedService.accentLight }}>
                                {selectedService.emoji}
                            </div>
                            <div>
                                <h5 className="text-2xl font-black text-slate-900 leading-none">{selectedService.number}</h5>
                                <p className="text-[13px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{selectedService.label} Helpline</p>
                            </div>
                        </div>
                        <a 
                            href={`tel:${selectedService.number}`}
                            className={`w-full py-4 rounded-2xl bg-linear-to-r ${selectedService.gradient} text-white font-black text-sm text-center no-underline flex items-center justify-center gap-3 transition-all shadow-lg active:scale-95 group`}
                            style={{ boxShadow: `0 12px 24px ${selectedService.accentGlow}` }}
                        >
                            <Phone className="w-5 h-5 group-hover:animate-shake" />
                            Call Emergency Dispatch
                        </a>
                    </div>

                    {/* Safety Checklist */}
                    <div className="bg-slate-950 rounded-3xl p-6 border border-slate-800 shadow-2xl relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                                <Shield className="w-5 h-5 text-emerald-500" />
                                <h5 className="text-[13px] font-black text-emerald-500 uppercase tracking-widest">Safety Checklist</h5>
                            </div>
                            <ul className="m-0 p-0 list-none space-y-4">
                                {[
                                    'Stay calm and remain at your current location.',
                                    'Keep your mobile line free for dispatcher callback.',
                                    'If safe, move to an open area with clear visibility.',
                                    'Share your live location with an emergency contact.'
                                ].map((tip, i) => (
                                    <li key={i} className="flex gap-3 text-white/70 text-[13px] leading-relaxed font-semibold">
                                        <span className="text-emerald-500/50 mt-1">•</span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Panic/Cancel Button */}
                    <button 
                        onClick={onCancel}
                        className="w-full py-4 rounded-2xl bg-white border border-slate-200 text-slate-400 font-extrabold text-sm flex items-center justify-center gap-2 transition-all hover:bg-red-50 hover:text-red-500 hover:border-red-200 active:scale-95"
                    >
                        <X className="w-4 h-4" />
                        Cancel & Stop Tracking
                    </button>
                </div>
            </div>

            
        </motion.div>
    );
}
