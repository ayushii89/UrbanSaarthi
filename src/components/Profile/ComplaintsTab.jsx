import { motion } from 'framer-motion';
import { ClipboardList, MapPin, Clock, FileText } from 'lucide-react';

import { STATUS_COLORS, formatTimestamp } from '../../utils/profileUtils';

export default function ComplaintsTab({ complaints, setSelectedComplaint }) {
    if (complaints.length === 0) {
        return (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
                <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-extrabold text-slate-700 mb-2">No Complaints Yet</h3>
                <p className="text-slate-400 text-sm">File your first complaint from the Complaint page.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {complaints.map(c => {
                const sc = STATUS_COLORS[c.status] || STATUS_COLORS.submitted;
                return (
                    <div 
                        key={c.ticketId} 
                        onClick={() => setSelectedComplaint(c)} 
                        className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs cursor-pointer transition-transform duration-200 hover:scale-[1.01]"
                    >
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                            <span className="font-mono text-[13px] font-bold text-slate-900">{c.ticketId}</span>
                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${sc.bg} ${sc.text} border ${sc.border}`}>
                                {sc.label}
                            </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 mb-1.5">{c.issueLabel || c.issueType}</h4>
                        <p className="text-sm text-slate-500 leading-relaxed mb-3">
                            {c.description?.substring(0, 150)}{c.description?.length > 150 ? '...' : ''}
                        </p>
                        <div className="flex gap-4 flex-wrap text-xs text-slate-400 font-medium">
                            <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {c.ward}
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {formatTimestamp(c.createdAt)}
                            </span>
                            {c.department && (
                                <span className="flex items-center gap-1">
                                    <FileText className="w-3 h-3" /> {c.department}
                                </span>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
