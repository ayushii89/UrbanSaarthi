import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Clock, FileText, Stethoscope } from 'lucide-react';

import { STATUS_COLORS, formatTimestamp } from '../../utils/profileUtils';

export default function ProfileModals({ 
    selectedComplaint, 
    setSelectedComplaint, 
    selectedReport, 
    setSelectedReport,
    citizenName
}) {
    return (
        <AnimatePresence>
            {/* Complaint Modal */}
            {selectedComplaint && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="fixed inset-0 bg-black/50 z-999 flex items-center justify-center p-6 backdrop-blur-xs"
                    onClick={() => setSelectedComplaint(null)}
                >
                    <motion.div 
                        initial={{ scale: 0.95, y: 20 }} 
                        animate={{ scale: 1, y: 0 }} 
                        exit={{ scale: 0.95, y: 20 }} 
                        className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl" 
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                            <h3 className="text-lg font-extrabold text-slate-900 m-0">Complaint Details</h3>
                            <button onClick={() => setSelectedComplaint(null)} className="p-1.5 rounded-lg bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between mb-4">
                                <span className="font-mono font-bold text-slate-900 text-sm">{selectedComplaint.ticketId}</span>
                                <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).bg} ${(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).text} border ${(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).border}`}>
                                    {(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).label}
                                </span>
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-2">{selectedComplaint.issueLabel || selectedComplaint.issueType}</h4>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                {selectedComplaint.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Ward</p>
                                    <p className="font-bold text-slate-700 m-0">{selectedComplaint.ward}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Department</p>
                                    <p className="font-bold text-slate-700 m-0">{selectedComplaint.department || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reported On</p>
                                    <p className="font-bold text-slate-700 m-0">{formatTimestamp(selectedComplaint.createdAt)}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}

            {/* Medical Report Modal */}
            {selectedReport && (
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="fixed inset-0 bg-black/50 z-999 flex items-center justify-center p-6 backdrop-blur-xs"
                    onClick={() => setSelectedReport(null)}
                >
                    <motion.div 
                        initial={{ scale: 0.95, y: 20 }} 
                        animate={{ scale: 1, y: 0 }} 
                        exit={{ scale: 0.95, y: 20 }} 
                        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl" 
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                            <div className="flex items-center gap-3">
                                <Stethoscope size={24} className="text-brand" />
                                <h3 className="text-lg font-extrabold text-slate-900 m-0">Medical Report</h3>
                            </div>
                            <button onClick={() => setSelectedReport(null)} className="p-1.5 rounded-lg bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h4 className="text-2xl font-black text-slate-900 mb-1 leading-tight">{selectedReport.reportType}</h4>
                                    <p className="text-[13px] font-bold text-slate-400 m-0 uppercase tracking-wider">ID: {selectedReport.reportId}</p>
                                </div>
                                <span className={`px-4 py-1 rounded-full text-[12px] font-bold ${(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).bg} ${(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).text} border ${(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).border}`}>
                                    {(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).label}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-6 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Hospital / Clinic</p>
                                    <p className="font-extrabold text-slate-800 m-0">{selectedReport.hospital}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Prescribing Doctor</p>
                                    <p className="font-extrabold text-slate-800 m-0">{selectedReport.doctorName}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date Issued</p>
                                    <p className="font-extrabold text-slate-800 m-0">{formatTimestamp(selectedReport.createdAt)}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Patient Name</p>
                                    <p className="font-extrabold text-slate-800 m-0">{selectedReport.citizenName || citizenName}</p>
                                </div>
                            </div>

                            {selectedReport.notes && (
                                <div className="mb-6">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Detailed Notes / Findings</p>
                                    <div className="p-5 rounded-2xl border border-slate-200 text-slate-600 text-sm leading-relaxed font-medium bg-slate-50/50">
                                        {selectedReport.notes}
                                    </div>
                                </div>
                            )}

                            <button 
                                onClick={() => alert('Downloading PDF...')} 
                                className="w-full p-4 bg-linear-to-r from-brand to-brand-dark text-white rounded-xl border-none font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand/20 hover:shadow-brand/30 active:scale-95"
                            >
                                <FileText size={18} /> Download Full Report (PDF)
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
