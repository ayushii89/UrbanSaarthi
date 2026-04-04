import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, Stethoscope, Activity } from 'lucide-react';
import ComplaintsTab from './ComplaintsTab';
import MedicalReportsTab from './MedicalReportsTab';
import AIInsightsTab from './AIInsightsTab';
import OverviewStatsTab from './OverviewStatsTab';

export default function ProfileTabs({ 
    activeTab, 
    setActiveTab, 
    complaints, 
    medicalReports, 
    aiInsights, 
    isAnalyzing, 
    generateAIInsights, 
    setSelectedComplaint, 
    setSelectedReport, 
    handleLogout 
}) {
    const TABS = [
        { id: 'complaints', label: 'Complaints', icon: ClipboardList, count: complaints.length },
        { id: 'medical', label: 'Medical', icon: Stethoscope, count: medicalReports.length },
        { id: 'insights', label: 'AI Insights', icon: Activity, count: null },
        { id: 'stats', label: 'Overview', icon: Activity, count: null },
    ];

    return (
        <div className="w-full">
            {/* Tab buttons — scrollable on mobile */}
            <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
                {TABS.map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    const base = 'shrink-0 px-3 sm:px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-all flex items-center gap-1.5';
                    const active = 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm';
                    const inactive = 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50';

                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`${base} ${isActive ? active : inactive}`}
                        >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span className="whitespace-nowrap">{tab.label}</span>
                            {tab.count !== null && (
                                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                                    isActive ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                                }`}>
                                    {tab.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                >
                    {activeTab === 'complaints' && (
                        <ComplaintsTab 
                            complaints={complaints} 
                            setSelectedComplaint={setSelectedComplaint} 
                        />
                    )}
                    {activeTab === 'medical' && (
                        <MedicalReportsTab 
                            medicalReports={medicalReports} 
                            setSelectedReport={setSelectedReport} 
                        />
                    )}
                    {activeTab === 'insights' && (
                        <AIInsightsTab 
                            aiInsights={aiInsights} 
                            isAnalyzing={isAnalyzing} 
                            generateAIInsights={generateAIInsights} 
                        />
                    )}
                    {activeTab === 'stats' && (
                        <OverviewStatsTab />
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
