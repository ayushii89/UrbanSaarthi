import { motion } from 'framer-motion';
import { Activity, CheckCircle2 } from 'lucide-react';

export default function AIInsightsTab({ 
    aiInsights, 
    isAnalyzing, 
    generateAIInsights 
}) {
    return (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs relative overflow-hidden">
            {/* Decorative AI Background Gradient */}
            <div className="absolute -top-1/2 -left-1/2 w-200 h-200 bg-radial-gradient from-brand/5 to-transparent z-0 animate-[spin_20s_linear_infinite]" />

            <div className="relative z-10 flex flex-col gap-8">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-brand to-brand-dark flex items-center justify-center text-white shadow-lg shadow-brand/40 relative">
                            <Activity className="w-7 h-7" />
                            {isAnalyzing && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                </span>
                            )}
                        </div>
                        <div>
                            <h3 className="text-xl font-extrabold text-slate-900 m-0 leading-tight">SAARTHI AI</h3>
                            <p className="text-[13px] text-slate-500 m-0">Personalized Civic & Health Intelligence</p>
                        </div>
                    </div>

                    <button
                        onClick={generateAIInsights}
                        disabled={isAnalyzing}
                        className="px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-bold cursor-pointer disabled:cursor-not-allowed flex items-center gap-2 transition-all hover:bg-slate-100 active:scale-95"
                    >
                        {isAnalyzing ? 'Analyzing Data...' : 'Refresh Analysis ↻'}
                    </button>
                </div>

                {isAnalyzing ? (
                    <div className="py-12 text-center">
                        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-brand/10 flex items-center justify-center shadow-inner">
                            <Activity className="w-8 h-8 text-brand animate-pulse" />
                        </div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">Synthesizing Your Data</h4>
                        <p className="text-sm text-slate-500 max-w-xs mx-auto">UrbanSaarthi AI is reviewing your recent complaints, health records, and ward statistics...</p>
                    </div>
                ) : aiInsights ? (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ duration: 0.4 }} 
                        className="flex flex-col gap-6"
                    >
                        <div className="p-5 rounded-2xl bg-linear-to-r from-brand/5 to-white border-l-4 border-brand font-medium text-slate-700 leading-relaxed italic">
                            "{aiInsights.summary}"
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {aiInsights.recommendations.map((rec, idx) => (
                                <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                                    <div className="w-7 h-7 rounded-lg bg-brand/10 text-brand flex items-center justify-center shrink-0 font-extrabold text-xs">
                                        {idx + 1}
                                    </div>
                                    <p className="text-sm text-slate-600 leading-relaxed font-semibold m-0">
                                        {rec}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-2 mt-2 opacity-60">
                            <CheckCircle2 className="w-4 h-4 text-brand" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Analysis complete & up to date</span>
                        </div>
                    </motion.div>
                ) : null}
            </div>
        </div>
    );
}
