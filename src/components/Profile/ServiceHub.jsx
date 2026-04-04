import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Stethoscope, Truck, Bell } from 'lucide-react';

const SERVICES = [
    { label: 'File Complaint', to: '/complaints', Icon: ClipboardList, color: 'text-emerald-600', bgColor: 'bg-emerald-50', desc: 'AI‑powered grievance' },
    { label: 'Healthcare AI', to: '/portal/healthcare', Icon: Stethoscope, color: 'text-sky-600', bgColor: 'bg-sky-50', desc: 'Symptom analysis' },
    { label: 'Track Truck', to: '/live-map', Icon: Truck, color: 'text-amber-600', bgColor: 'bg-amber-50', desc: 'GPS fleet tracking' },
    { label: 'Broadcasts', to: '/portal/broadcast', Icon: Bell, color: 'text-violet-600', bgColor: 'bg-violet-50', desc: 'Ward bulletins' },
];

export default function ServiceHub() {
    const navigate = useNavigate();

    return (
        <div className="mb-6">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-4 bg-emerald-500 rounded-full" />
                Service Hub
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {SERVICES.map(service => (
                    <motion.div 
                        key={service.label}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate(service.to)}
                        className="p-3 sm:p-4 rounded-xl bg-white border border-slate-200 cursor-pointer transition-shadow hover:shadow-md"
                    >
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg ${service.bgColor} ${service.color} flex items-center justify-center mb-2`}>
                            <service.Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5 leading-tight">{service.label}</h4>
                        <p className="text-[10px] sm:text-xs text-slate-500 leading-snug">{service.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
