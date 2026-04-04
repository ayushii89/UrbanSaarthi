import { motion } from 'framer-motion';
import { Stethoscope, CheckCircle2, Clock } from 'lucide-react';

import { STATUS_COLORS, formatTimestamp } from '../../utils/profileUtils';

export default function MedicalReportsTab({ medicalReports, setSelectedReport }) {
    if (medicalReports.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
                <Stethoscope className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-extrabold text-slate-700 mb-2">No Medical Reports</h3>
                <p className="text-slate-400 text-sm">Your medical reports from government hospitals will appear here.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {medicalReports.map(r => {
                const sc = STATUS_COLORS[r.status] || STATUS_COLORS.pending;
                return (
                    <div 
                        key={r.reportId} 
                        onClick={() => setSelectedReport(r)} 
                        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs cursor-pointer transition-transform duration-200 hover:scale-[1.01]"
                    >
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${r.status === 'completed' ? 'bg-green-50' : 'bg-amber-50'} flex items-center justify-center`}>
                                    {r.status === 'completed' ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Clock className="w-5 h-5 text-amber-500" />}
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-slate-900 m-0 leading-tight">{r.reportType}</h4>
                                    <p className="text-[11px] font-bold text-slate-400 tracking-wider m-0 uppercase">{r.reportId}</p>
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${sc.bg} ${sc.text} border ${sc.border}`}>
                                {sc.label}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Hospital</p>
                                <p className="text-[13px] font-bold text-slate-700">{r.hospital}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Doctor</p>
                                <p className="text-[13px] font-bold text-slate-700">{r.doctorName}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                                <p className="text-[13px] font-bold text-slate-700">{formatTimestamp(r.createdAt)}</p>
                            </div>
                        </div>

                        {r.notes && (
                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-[13px] text-slate-600 leading-relaxed font-medium">
                                <span className="font-extrabold text-slate-800">Notes: </span>{r.notes}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
