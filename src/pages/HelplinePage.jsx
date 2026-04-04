import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Phone, Mail, AlertTriangle, FileText, Sparkles, Copy, Loader2, Printer } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { ref, push, set, serverTimestamp } from 'firebase/database';
import { GoogleGenAI } from '@google/genai';

const GEMINI_KEY = 'AIzaSyBXLVQO85TKBCZnx_Xx8jKoXSvMJrAvqHw';
const ai = GEMINI_KEY ? new GoogleGenAI({ apiKey: GEMINI_KEY }) : null;

const ISSUE_TYPES = [
    { value: 'missed', label: 'Missed Truck Collection', icon: '🚛', dept: 'MCD Sanitation Division' },
    { value: 'overflow', label: 'Overflowing Public Bin', icon: '🗑️', dept: 'MCD Sanitation Division' },
    { value: 'illegal', label: 'Illegal Dumping', icon: '⚠️', dept: 'MCD Environment Wing' },
    { value: 'pothole', label: 'Potholes / Road Damage', icon: '🕳️', dept: 'PWD Road Maintenance' },
    { value: 'water', label: 'Water Supply Issue', icon: '💧', dept: 'Delhi Jal Board' },
    { value: 'streetlight', label: 'Broken Streetlight', icon: '💡', dept: 'BSES / Electrical Division' },
    { value: 'drainage', label: 'Drainage / Sewage', icon: '🚰', dept: 'Delhi Jal Board' },
    { value: 'encroachment', label: 'Encroachment', icon: '🏗️', dept: 'MCD Enforcement Wing' },
    { value: 'other', label: 'Other Civic Issue', icon: '📋', dept: 'Municipal Corporation' },
];

function generateTicketId() {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `US-${ts}-${rand}`;
}

export default function HelplinePage() {
    const [step, setStep] = useState('form');
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', issueType: '', ward: '', description: '' });
    const [error, setError] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [aiEmail, setAiEmail] = useState('');
    const [ticketId, setTicketId] = useState('');
    const [copied, setCopied] = useState(false);
    
    const emailRef = useRef(null);

    useEffect(() => {
        const saved = sessionStorage.getItem('urbansaarthi_citizen');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setFormData(prev => ({
                    ...prev,
                    name: data.name || '',
                    phone: data.phone || '',
                    email: data.email || ''
                }));
            } catch { /* ignore */ }
        }
    }, []);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, phone, issueType, ward, description } = formData;
        if (!name || !phone || !issueType || !ward || !description) {
            setError('Please fill out all required fields.');
            return;
        }

        setStep('generating');
        setIsGenerating(true);

        const issue = ISSUE_TYPES.find(i => i.value === issueType);
        const tid = generateTicketId();
        setTicketId(tid);

        // Generate AI email draft
        try {
            if (!ai) throw new Error('AI not configured');

            const prompt = `You are a professional civic complaint email writer. Write a formal complaint email to the ${issue.dept} regarding the following issue.

Citizen Details:
- Name: ${name}
- Phone: ${phone}
- Email: ${email || 'Not provided'}
- Ward/Locality: ${ward}

Issue Type: ${issue.label}
Description: ${description}

Ticket Reference: ${tid}

Write a professional, respectful complaint email that:
1. Has a proper subject line
2. Addresses the relevant department head
3. Clearly describes the issue with location details
4. Requests timely action
5. Includes citizen contact details for follow-up
6. Is formal but empathetic
7. Ends with a polite closing

IMPORTANT: Write the FULL email including Subject, To, Body. Keep it concise but comprehensive.`;

            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: prompt,
                config: { temperature: 0.4 }
            });

            setAiEmail(response.text || 'Failed to generate email. Please try again.');
        } catch (err) {
            console.error('AI generation error:', err);
            // Fallback: Generate a template email
            setAiEmail(`Subject: Urgent Civic Complaint — ${issue.label} in ${ward}\n\nTo: The Commissioner,\n${issue.dept}\nNew Delhi\n\nRef: Complaint Ticket ${tid}\n\nRespected Sir/Madam,\n\nI, ${name}, a resident of ${ward}, am writing to bring to your kind attention a serious civic issue regarding ${issue.label.toLowerCase()}.\n\n${description}\n\nThis issue has been causing significant inconvenience to the residents of the area. I kindly request your immediate intervention and action to resolve this matter at the earliest.\n\nContact Details:\n- Name: ${name}\n- Phone: ${phone}${email ? `\n- Email: ${email}` : ''}\n- Location: ${ward}\n\nI trust that the ${issue.dept} will take prompt action to address this concern.\n\nThanking you,\n${name}\nDate: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`);
        }

        setIsGenerating(false);
        setStep('review');
    };

    const handleFinalSubmit = async () => {
        const issue = ISSUE_TYPES.find(i => i.value === formData.issueType);

        // Save to Firebase
        try {
            const complaintRef = ref(db, `complaints/${ticketId}`);
            await set(complaintRef, {
                ticketId,
                citizenName: formData.name,
                citizenPhone: formData.phone,
                citizenEmail: formData.email || '',
                issueType: formData.issueType,
                issueLabel: issue?.label || formData.issueType,
                department: issue?.dept || 'Municipal Corporation',
                ward: formData.ward,
                description: formData.description,
                aiDraftedEmail: aiEmail,
                status: 'submitted',
                createdAt: Date.now(),
                updatedAt: Date.now(),
            });
        } catch (err) {
            console.error('Firebase write error:', err);
        }

        setStep('submitted');
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(aiEmail).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const handleReset = () => {
        setStep('form');
        setFormData({ name: '', email: '', phone: '', issueType: '', ward: '', description: '' });
        setAiEmail('');
        setTicketId('');
        setError('');
    };

    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                            <Phone style={{ width: '0.875rem', height: '0.875rem' }} /> City Complaint
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Complaints</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            File a civic complaint and our AI will draft a professional email to the relevant authority. Track your complaint status in your profile.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section style={{ paddingBottom: '6rem' }}>
                <div style={{ maxWidth: '52rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <AnimatePresence mode="wait">
                        {/* STEP 1: FORM */}
                        {step === 'form' && (
                            <motion.div key="form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                                <div style={{ background: '#fff', borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}>
                                    <div style={{ padding: '2.5rem 2.5rem 2rem', background: 'linear-gradient(135deg, #0f172a, #1e293b)', color: '#fff', textAlign: 'center' }}>
                                        <h2 style={{ fontSize: '1.75rem', fontWeight: 300, marginBottom: '0.5rem' }}>Register a <span style={{ fontWeight: 700 }}>Complaint</span></h2>
                                        <p style={{ color: '#94a3b8', fontSize: '0.9375rem' }}>Fill in the details below. Our AI will draft a professional complaint email for you.</p>
                                    </div>

                                    <form onSubmit={handleSubmit} style={{ padding: '2.5rem' }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                                            <div>
                                                <label style={labelStyle}>Full Name (Profile) *</label>
                                                <input required readOnly type="text" value={formData.name || 'Sign in to report'} placeholder="Your full name" style={{ ...inputStyle, background: '#f1f5f9', cursor: 'not-allowed', opacity: 0.8 }} title="Name is locked to your profile." />
                                            </div>
                                            <div>
                                                <label style={labelStyle}>Phone Number *</label>
                                                <input required readOnly type="tel" value={formData.phone} placeholder="+91 98765 43210" style={{ ...inputStyle, background: '#f1f5f9', cursor: 'not-allowed', opacity: 0.8 }} title="Phone is locked to your profile." />
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
                                            <div>
                                                <label style={labelStyle}>Email (optional)</label>
                                                <input type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} placeholder="your.email@example.com" style={inputStyle} />
                                            </div>
                                            <div>
                                                <label style={labelStyle}>Ward / Locality *</label>
                                                <input required type="text" value={formData.ward} onChange={e => handleChange('ward', e.target.value)} placeholder="e.g. Karol Bagh (Ward 85)" style={inputStyle} />
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '1.25rem' }}>
                                            <label style={labelStyle}>Issue Type *</label>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '0.625rem' }}>
                                                {ISSUE_TYPES.map(issue => (
                                                    <button
                                                        key={issue.value}
                                                        type="button"
                                                        onClick={() => handleChange('issueType', issue.value)}
                                                        style={{
                                                            padding: '0.75rem 0.875rem', borderRadius: '0.75rem',
                                                            border: formData.issueType === issue.value ? '2px solid #10B981' : '1.5px solid #e2e8f0',
                                                            background: formData.issueType === issue.value ? '#f0fdf4' : '#f8fafc',
                                                            cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                                                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                                                        }}
                                                    >
                                                        <span style={{ fontSize: '1.125rem' }}>{issue.icon}</span>
                                                        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#1e293b' }}>{issue.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '1.5rem' }}>
                                            <label style={labelStyle}>Description *</label>
                                            <textarea
                                                required
                                                value={formData.description}
                                                onChange={e => handleChange('description', e.target.value)}
                                                placeholder="Describe the issue in detail — location, frequency, impact on residents..."
                                                rows={4}
                                                style={{ ...inputStyle, resize: 'vertical', minHeight: '100px' }}
                                            />
                                        </div>

                                        {error && (
                                            <div style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <AlertTriangle style={{ width: '1rem', height: '1rem' }} /> {error}
                                            </div>
                                        )}

                                        <button type="submit" style={btnPrimary}>
                                            <Sparkles style={{ width: '1.125rem', height: '1.125rem' }} />
                                            Generate AI Complaint Email
                                        </button>
                                    </form>
                                </div>

                                {/* Emergency Numbers */}
                                <div style={{ marginTop: '1.5rem', borderRadius: '1rem', background: '#0f172a', padding: '1.5rem', color: '#fff' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>📞 Emergency Helpline Numbers</p>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.625rem' }}>
                                        {[
                                            { num: '112', label: 'Emergency' },
                                            { num: '100', label: 'Police' },
                                            { num: '101', label: 'Fire' },
                                            { num: '102', label: 'Ambulance' },
                                            { num: '1800-111-555', label: 'MCD Helpline' },
                                            { num: '1916', label: 'Delhi Jal Board' },
                                        ].map(h => (
                                            <a key={h.num} href={`tel:${h.num}`} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '0.625rem', padding: '0.75rem', textAlign: 'center', textDecoration: 'none', color: '#fff', transition: 'background 0.2s' }}>
                                                <p style={{ fontSize: '1rem', fontWeight: 900, color: '#34D399', margin: 0 }}>{h.num}</p>
                                                <p style={{ fontSize: '0.6875rem', color: '#94a3b8', margin: '0.125rem 0 0' }}>{h.label}</p>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2: GENERATING */}
                        {step === 'generating' && (
                            <motion.div key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                style={{ textAlign: 'center', padding: '6rem 2rem', background: '#fff', borderRadius: '1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}
                            >
                                <div style={{ width: '4rem', height: '4rem', border: '3px solid #e2e8f0', borderTopColor: '#10B981', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1.5rem' }} />
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>AI is Drafting Your Email...</h3>
                                <p style={{ color: '#64748b', fontSize: '0.9375rem' }}>Gemini is composing a professional complaint email for you.</p>
                            </motion.div>
                        )}

                        {/* STEP 3: REVIEW */}
                        {step === 'review' && (
                            <motion.div key="review" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                                <div style={{ background: '#fff', borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}>
                                    <div style={{ padding: '2rem 2.5rem', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                            <Sparkles style={{ width: '1.25rem', height: '1.25rem' }} />
                                            <h2 style={{ fontSize: '1.375rem', fontWeight: 800, margin: 0 }}>AI-Drafted Complaint Email</h2>
                                        </div>
                                        <p style={{ fontSize: '0.8125rem', opacity: 0.9 }}>Review the email below. You can edit it before submitting. Ticket: <b>{ticketId}</b></p>
                                    </div>

                                    <div style={{ padding: '2rem 2.5rem' }}>
                                        <textarea
                                            ref={emailRef}
                                            value={aiEmail}
                                            onChange={e => setAiEmail(e.target.value)}
                                            rows={18}
                                            style={{ ...inputStyle, fontFamily: "'Inter', sans-serif", fontSize: '0.875rem', lineHeight: 1.8, minHeight: '350px', resize: 'vertical' }}
                                        />

                                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                                            <button onClick={handleCopy} style={{ ...btnOutline, flex: '0 0 auto' }}>
                                                <Copy style={{ width: '1rem', height: '1rem' }} />
                                                {copied ? 'Copied!' : 'Copy Email'}
                                            </button>
                                            <button onClick={() => {
                                                let printDiv = document.getElementById('ai-email-print-container');
                                                if (printDiv) printDiv.remove();
                                                printDiv = document.createElement('div');
                                                printDiv.id = 'ai-email-print-container';
                                                printDiv.innerHTML = `
                                                    <div style="font-family: 'Inter', 'Segoe UI', sans-serif; max-width: 700px; margin: 0 auto; padding: 40px;">
                                                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #e2e8f0;">
                                                            <div style="font-size: 24px; font-weight: 900; color: #0f172a;">UrbanSaarthi</div>
                                                            <div style="font-size: 12px; color: #64748b;">AI-Drafted Complaint Email</div>
                                                        </div>
                                                        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 20px;">
                                                            <div style="font-size: 11px; color: #94a3b8; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">Ticket Reference</div>
                                                            <div style="font-size: 16px; font-weight: 900; color: #10B981; font-family: monospace;">${ticketId}</div>
                                                        </div>
                                                        <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.8; color: #1e293b;">${aiEmail.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
                                                        <div style="margin-top: 32px; padding-top: 16px; border-top: 2px solid #e2e8f0; font-size: 11px; color: #94a3b8; text-align: center;">Generated by UrbanSaarthi AI · ${new Date().toLocaleString('en-IN')}</div>
                                                    </div>
                                                `;
                                                printDiv.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#fff;z-index:99999;overflow:auto;';
                                                document.body.appendChild(printDiv);
                                                window.print();
                                                setTimeout(() => printDiv.remove(), 1500);
                                            }} style={{ ...btnOutline, flex: '0 0 auto' }}>
                                                <Printer style={{ width: '1rem', height: '1rem' }} />
                                                Print Email
                                            </button>
                                            <button onClick={() => setStep('form')} style={{ ...btnOutline, flex: '0 0 auto' }}>
                                                ← Modify Details
                                            </button>
                                            <button onClick={handleFinalSubmit} style={{ ...btnPrimary, flex: 1 }}>
                                                <Send style={{ width: '1.125rem', height: '1.125rem' }} />
                                                Submit Complaint
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 4: SUBMITTED */}
                        {step === 'submitted' && (
                            <motion.div key="submitted" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                                style={{ textAlign: 'center', padding: '5rem 2rem', background: '#fff', borderRadius: '1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}
                            >
                                <div style={{ width: '5rem', height: '5rem', background: 'linear-gradient(135deg, #10B981, #059669)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', boxShadow: '0 8px 24px rgba(16,185,129,0.3)' }}>
                                    <CheckCircle2 style={{ width: '2.5rem', height: '2.5rem', color: '#fff' }} />
                                </div>
                                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>Complaint Submitted!</h2>
                                <p style={{ fontSize: '1.0625rem', color: '#64748b', marginBottom: '0.5rem' }}>Your complaint has been filed successfully.</p>
                                <div style={{ display: 'inline-block', padding: '0.75rem 1.5rem', borderRadius: '0.75rem', background: '#f0fdf4', border: '1px solid #bbf7d0', marginBottom: '2rem' }}>
                                    <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '0 0 0.25rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ticket ID</p>
                                    <p style={{ fontSize: '1.25rem', fontWeight: 900, color: '#10B981', margin: 0, fontFamily: 'monospace' }}>{ticketId}</p>
                                </div>
                                <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginBottom: '2rem', maxWidth: '24rem', margin: '0 auto 2rem' }}>
                                    Track your complaint status in the <b>Profile</b> page. You'll see real-time updates there.
                                </p>
                                <button onClick={handleReset} style={btnPrimary}>
                                    <FileText style={{ width: '1.125rem', height: '1.125rem' }} />
                                    File Another Complaint
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            
        </PageTransition>
    );
}

/* ═══════════════════════════════════════════════
   SHARED STYLES
   ═══════════════════════════════════════════════ */
const labelStyle = {
    display: 'block', fontSize: '0.8125rem', fontWeight: 700, color: '#475569',
    textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem',
};

const inputStyle = {
    width: '100%', padding: '0.875rem 1rem', borderRadius: '0.75rem',
    border: '1.5px solid #e2e8f0', background: '#f8fafc',
    fontFamily: 'inherit', fontSize: '0.9375rem', color: '#0f172a',
    transition: 'all 0.2s', boxSizing: 'border-box', outline: 'none',
};

const btnPrimary = {
    width: '100%', padding: '1rem', background: 'linear-gradient(135deg, #10B981, #059669)',
    color: '#fff', fontWeight: 800, fontSize: '1rem', borderRadius: '0.75rem',
    border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
    justifyContent: 'center', gap: '0.5rem', transition: 'all 0.3s',
    boxShadow: '0 4px 14px rgba(16,185,129,0.3)',
};

const btnOutline = {
    padding: '0.875rem 1.25rem', background: '#fff', color: '#475569',
    fontWeight: 700, fontSize: '0.875rem', borderRadius: '0.75rem',
    border: '1.5px solid #e2e8f0', cursor: 'pointer', display: 'flex',
    alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.2s',
};
