import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function FeedbackPage() {
    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setFormStatus('success');
            setTimeout(() => setFormStatus('idle'), 5000); // Reset after 5s
        }, 1500);
    };

    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                            Report an Issue
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            Complaints &{' '}
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Complaints</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            Notice a missed garbage collection or overflowing bin? Report it directly to the Municipal Corporation.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section style={{ paddingBottom: '6rem' }}>
                <div style={{ maxWidth: '48rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{ background: '#fff', borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}
                    >
                        <div className="feedback-header" style={{ padding: '3rem 3rem 2rem', background: 'linear-gradient(135deg, #0f172a, #1e293b)', color: '#fff', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '2rem', fontWeight: 300, marginBottom: '0.75rem' }}>Submit a <span style={{ fontWeight: 700 }}>Complaint</span></h2>
                            <p style={{ color: '#94a3b8', fontSize: '1rem', maxWidth: '30rem', margin: '0 auto' }}>
                                Report missed garbage collections, overflowing bins, or provide general feedback.
                            </p>
                        </div>

                        <div className="feedback-form-area" style={{ padding: '2.5rem 3rem 3rem' }}>
                            <AnimatePresence mode="wait">
                                {formStatus === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        style={{ textAlign: 'center', padding: '3rem 0' }}
                                    >
                                        <div style={{ width: '4rem', height: '4rem', background: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                            <CheckCircle2 style={{ width: '2rem', height: '2rem', color: '#fff' }} />
                                        </div>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Complaint Submitted</h3>
                                        <p style={{ color: '#64748b' }}>Your complaint has been forwarded to the relevant ward officer.</p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                                    >
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                            <div>
                                                <label className="form-label">Full Name</label>
                                                <input required type="text" placeholder="John Doe" className="form-input" />
                                            </div>
                                            <div>
                                                <label className="form-label">Phone Number</label>
                                                <input required type="tel" placeholder="+91 98765 43210" className="form-input" />
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                            <div>
                                                <label className="form-label">Issue Type</label>
                                                <select className="form-input" required defaultValue="">
                                                    <option value="" disabled>Select an issue...</option>
                                                    <option value="missed">Missed Truck Collection</option>
                                                    <option value="overflow">Overflowing Public Bin</option>
                                                    <option value="illegal">Illegal Dumping</option>
                                                    <option value="feedback">General Feedback</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="form-label">Ward / Locality</label>
                                                <input required type="text" placeholder="e.g. Karol Bagh (Ward 85)" className="form-input" />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="form-label">Description</label>
                                            <textarea required placeholder="Please provide details about the issue..." rows={4} className="form-input"></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={formStatus === 'submitting'}
                                            style={{
                                                marginTop: '0.5rem',
                                                padding: '1rem',
                                                background: formStatus === 'submitting' ? '#94a3b8' : '#10B981',
                                                color: '#fff',
                                                fontWeight: 800,
                                                fontSize: '1rem',
                                                borderRadius: '0.75rem',
                                                border: 'none',
                                                cursor: formStatus === 'submitting' ? 'not-allowed' : 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                transition: 'all 0.3s'
                                            }}
                                            className="submit-btn"
                                        >
                                            {formStatus === 'submitting' ? (
                                                'Submitting...'
                                            ) : (
                                                <>
                                                    <Send style={{ width: '1.125rem', height: '1.125rem' }} />
                                                    Submit to MCD
                                                </>
                                            )}
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </section>

            <style>{`
                .form-label { display: block; font-size: 0.8125rem; font-weight: 700; color: '#475569'; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; }
                .form-input { width: 100%; padding: 0.875rem 1rem; border-radius: 0.625rem; border: 1px solid #cbd5e1; background: #f8fafc; font-family: inherit; font-size: 0.9375rem; color: #0f172a; transition: all 0.2s; box-sizing: border-box; }
                .form-input:focus { outline: none; border-color: #10B981; background: #fff; box-shadow: 0 0 0 3px rgba(16,185,129,0.15); }
                .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(16,185,129,0.25); }
            `}</style>
        </PageTransition>
    );
}
