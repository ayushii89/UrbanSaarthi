import { motion } from 'framer-motion';

export default function OverviewStatsTab() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Complaint Activity Graph */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs group">
                <h3 className="text-base font-extrabold text-slate-900 mb-6 flex items-center justify-between">
                    Complaint Activity (Last 7 Days)
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100 italic">Historical View</span>
                </h3>
                <div className="h-48 w-full relative flex items-end justify-between px-2">
                    {[0.1, 0.4, 0.2, 0.8, 0.3, 0.6, 0.5].map((val, i) => (
                        <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${val * 100}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="w-[10%] bg-linear-to-t from-brand to-brand-light rounded-t-lg shadow-inner group-hover:from-brand-dark group-hover:to-brand transition-all duration-500"
                        />
                    ))}
                    <div className="absolute -bottom-6 w-full flex justify-between text-[10px] font-bold text-slate-400">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </div>

            {/* AQI Trend */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs group relative overflow-hidden">
                <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center justify-between">
                    Air Quality Index (AQI) Trend
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100 italic">Real-time Sensor</span>
                </h3>
                <svg viewBox="0 0 400 100" className="w-full h-32 overflow-visible">
                    <motion.path
                        d="M0 80 C 50 60, 100 90, 150 70 C 200 50, 250 80, 300 40 C 350 0, 380 30, 400 20"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2 }}
                    />
                </svg>
                <div className="mt-4 text-center">
                    <span className="text-4xl font-black text-slate-900 leading-tight">142</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mt-1">
                        Status: <span className="text-amber-500 italic lowercase font-extrabold">Moderate</span>
                    </span>
                </div>
            </div>
        </div>
    );
}
