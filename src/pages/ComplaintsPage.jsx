import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Mic, MicOff, Camera, X, Loader2, Sparkles, Image as ImageIcon, ArrowLeft, FileText, Edit3, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { db, storage } from '../firebase';
import { ref, push } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { GoogleGenAI } from '@google/genai';

const API_KEY = 'AIzaSyBXLVQO85TKBCZnx_Xx8jKoXSvMJrAvqHw';
const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = error => reject(error);
});

const issueLabels = {
    missed: 'Missed Truck Collection',
    overflow: 'Overflowing Public Bin',
    illegal: 'Illegal Dumping',
    complaints: 'General Complaints'
};

export default function ComplaintsPage() {
    // Step: 'form' → 'generating' → 'preview' → 'submitting' → 'success'
    const [step, setStep] = useState('form');
    const [citizen, setCitizen] = useState({ name: '', phone: '' });
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const saved = sessionStorage.getItem('urbansaarthi_citizen');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setCitizen(data);
                setIsLoggedIn(true);
                setFormData(prev => ({
                    ...prev,
                    name: data.name || '',
                    phone: data.phone || ''
                }));
            } catch { /* ignore */ }
        }
    }, []);

    const [formData, setFormData] = useState({ 
        name: '', 
        phone: '', 
        issueType: '', 
        ward: '', 
        state: '',
        district: '',
        description: '' 
    });

    // AI-generated formal complaint letter
    const [complaintLetter, setComplaintLetter] = useState('');

    // Voice and AI states
    const [isRecording, setIsRecording] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isDrafting, setIsDrafting] = useState(false);
    const recognitionRef = useRef(null);
    const fileInputRef = useRef(null);

    // Initialize Web Speech API
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = false;

            recognitionRef.current.onresult = (event) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript + ' ';
                    }
                }
                if (finalTranscript) {
                    setFormData(prev => ({
                        ...prev,
                        description: prev.description + (prev.description.endsWith(' ') ? '' : ' ') + finalTranscript
                    }));
                }
            };

            recognitionRef.current.onerror = (e) => {
                console.error('Speech recognition error', e);
                setIsRecording(false);
            };

            recognitionRef.current.onend = () => {
                setIsRecording(false);
            };
        }
    }, []);

    const toggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
        } else {
            if (recognitionRef.current) {
                recognitionRef.current.start();
                setIsRecording(true);
            } else {
                alert('Your browser does not support Speech Recognition. Please use Chrome or Safari.');
            }
        }
    };

    const handleImageSelect = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));

        setIsAnalyzing(true);
        try {
            const base64Data = await fileToBase64(file);
            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: [
                    "Analyze this civic issue image. Strictly respond in JSON format with exactly two keys: 'issueType' (must be exactly one of: 'missed', 'overflow', 'illegal', 'complaints') and 'description' (a professional 2 sentence description of the civic issue observed in the image). Do not include any other markdown formatting or conversational text.",
                    { inlineData: { data: base64Data, mimeType: file.type } }
                ]
            });
            
            const rawText = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
            const result = JSON.parse(rawText);

            setFormData(prev => ({
                ...prev,
                issueType: result.issueType || 'overflow',
                description: prev.description + (prev.description ? '\n\n' : '') + result.description
            }));
        } catch (err) {
            console.error('Vision AI Error:', err);
            setFormData(prev => ({
                ...prev,
                issueType: 'overflow',
                description: prev.description + (prev.description ? '\n\n' : '') + '[AI Note]: Photo attached. Please review the image for civic issue details.'
            }));
        } finally {
            setIsAnalyzing(false);
        }
    };

    const enhanceText = async () => {
        if (!formData.description.trim()) return;
        setIsDrafting(true);
        try {
            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: `Rewrite the following raw voice dictation or rough text into a clear, highly professional grammar-corrected civic complaint description. Keep it formal and concise (2-4 sentences). Raw text: ${formData.description}`
            });
            setFormData(prev => ({ ...prev, description: response.text.trim() }));
        } catch (err) {
            console.error("AI Draft Error:", err);
        }
        setIsDrafting(false);
    };

    const removeImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    // STEP 2: Generate the formal complaint letter via AI
    const generateComplaintLetter = async (e) => {
        e.preventDefault();
        setStep('generating');

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: `You are a professional municipal complaint drafting assistant. Based on the following citizen-provided details, draft a formal civic complaint letter/statement that can be submitted to the municipal ward officer.

Details:
- Citizen Name: ${formData.name}
- Phone: ${formData.phone}
- Issue Type: ${issueLabels[formData.issueType] || formData.issueType}
- Ward / Locality: ${formData.ward}
${formData.district ? `- District: ${formData.district}` : ''}
${formData.state ? `- State: ${formData.state}` : ''}
- Citizen's Description: ${formData.description}

Write a professional, respectful, and clear complaint statement (5-8 sentences) addressed to the concerned local authority (e.g., "The Block Development Officer", "Municipal Commissioner", or "Ward Officer"${formData.district ? ` of ${formData.district}` : ''}${formData.state ? `, ${formData.state}` : ''}). Include:
1. A formal opening with the citizen's identity
2. A clear description of the issue
3. The location/ward details, and state/district if available
4. An urgent but polite request for action
5. A professional closing

Do NOT use any markdown formatting. Just plain text. Do not add subject line or date.`
            });

            setComplaintLetter(response.text.trim());
            setStep('preview');
        } catch (err) {
            console.error('AI Letter Generation Error:', err);
            // Fallback: create a basic letter manually
            const fallbackLetter = `Respected Ward Officer,\n\nI, ${formData.name}, am writing to bring to your attention a civic issue regarding "${issueLabels[formData.issueType] || formData.issueType}" in ${formData.ward}.\n\n${formData.description}\n\nI kindly request that appropriate action be taken at the earliest to resolve this matter. I can be reached at ${formData.phone} for any further information.\n\nThank you for your prompt attention to this matter.\n\nSincerely,\n${formData.name}`;
            setComplaintLetter(fallbackLetter);
            setStep('preview');
        }
    };

    // STEP 3: Final submission
    const handleFinalSubmit = async () => {
        setStep('submitting');
        
        try {
            let photoUrl = null;

            // Try image upload but don't let it block submission
            if (imageFile) {
                try {
                    const imgRef = storageRef(storage, `complaints/${Date.now()}_${imageFile.name}`);
                    await uploadBytes(imgRef, imageFile);
                    photoUrl = await getDownloadURL(imgRef);
                } catch (imgErr) {
                    console.warn('Image upload failed (Storage rules may block it), continuing without photo:', imgErr);
                }
            }

            const newComplaint = {
                ticketId: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
                citizenPhone: formData.phone,
                citizenName: formData.name,
                issueType: formData.issueType || 'Uncategorized',
                issueLabel: issueLabels[formData.issueType] || formData.issueType || 'General Issue',
                status: 'submitted',
                description: complaintLetter,
                ward: formData.ward,
                district: formData.district || '',
                state: formData.state || '',
                department: 'Sanitation',
                imageUrl: photoUrl,
                createdAt: Date.now()
            };

            await push(ref(db, 'complaints'), newComplaint);

            setStep('success');
            setFormData({ name: '', phone: '', issueType: '', ward: '', state: '', district: '', description: '' });
            setComplaintLetter('');
            removeImage();
            
            setTimeout(() => setStep('form'), 6000);
        } catch (err) {
            console.error('Submission error:', err);
            setStep('preview');
            alert('Failed to submit complaint. Please try again.');
        }
    };

    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                            <Sparkles style={{ width: '1rem', height: '1rem' }} /> AI-Powered Reporting
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            Report <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>complaints</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            {step === 'form' && 'Provide your details and our AI will draft a professional complaint letter for you to review.'}
                            {step === 'generating' && 'AI is drafting your formal complaint statement...'}
                            {step === 'preview' && 'Review your AI-drafted complaint below. Edit if needed, then submit.'}
                            {step === 'submitting' && 'Submitting your complaint...'}
                            {step === 'success' && 'Your complaint has been submitted successfully!'}
                        </p>

                        {/* Step indicator */}
                        {step !== 'success' && (
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                                {[
                                    { num: 1, label: 'Details', active: step === 'form' },
                                    { num: 2, label: 'AI Draft', active: step === 'generating' || step === 'preview' },
                                    { num: 3, label: 'Submit', active: step === 'submitting' }
                                ].map((s, i) => (
                                    <div key={s.num} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {i > 0 && <div style={{ width: '2rem', height: '2px', background: s.active ? '#10B981' : '#e2e8f0' }} />}
                                        <div style={{ 
                                            width: '2rem', height: '2rem', borderRadius: '50%', 
                                            background: s.active ? '#10B981' : '#e2e8f0', 
                                            color: s.active ? '#fff' : '#94a3b8',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '0.75rem', fontWeight: 800, transition: 'all 0.3s'
                                        }}>{s.num}</div>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: s.active ? '#10B981' : '#94a3b8' }}>{s.label}</span>
                                    </div>
                                ))}
                            </div>
                        )}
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
                        <div className="feedback-header" style={{ padding: '2rem 3rem 1.5rem', background: 'linear-gradient(135deg, #0f172a, #1e293b)', color: '#fff', textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 300, marginBottom: '0.5rem' }}>
                                {step === 'form' && <>Submit a <span style={{ fontWeight: 700 }}>Complaint</span></>}
                                {step === 'generating' && <><Loader2 size={24} className="animate-spin" style={{ display: 'inline', marginRight: '0.5rem' }} />Generating Complaint...</>}
                                {step === 'preview' && <><FileText size={24} style={{ display: 'inline', marginRight: '0.5rem' }} />Review Your Complaint</>}
                                {step === 'submitting' && <><Loader2 size={24} className="animate-spin" style={{ display: 'inline', marginRight: '0.5rem' }} />Submitting...</>}
                                {step === 'success' && <><CheckCircle2 size={24} style={{ display: 'inline', marginRight: '0.5rem' }} />Submitted!</>}
                            </h2>
                            <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
                                {step === 'form' && 'Fill in your details — AI will draft a formal letter for you.'}
                                {step === 'preview' && 'You can edit the letter below before final submission.'}
                            </p>
                        </div>

                        <div className="feedback-form-area" style={{ padding: '2.5rem 3rem 3rem' }}>
                            <AnimatePresence mode="wait">

                                {/* ═══ SUCCESS VIEW ═══ */}
                                {step === 'success' && (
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
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>Report Submitted Successfully</h3>
                                        <p style={{ color: '#64748b' }}>Your formal complaint has been forwarded to the local ward officer. Check your Profile page for real-time status updates.</p>
                                    </motion.div>
                                )}

                                {/* ═══ GENERATING VIEW ═══ */}
                                {step === 'generating' && (
                                    <motion.div
                                        key="generating"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        style={{ textAlign: 'center', padding: '4rem 0' }}
                                    >
                                        <div style={{ width: '4rem', height: '4rem', background: 'rgba(16,185,129,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                            <Loader2 size={28} className="animate-spin" style={{ color: '#10B981' }} />
                                        </div>
                                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>AI is Drafting Your Complaint</h3>
                                        <p style={{ color: '#64748b', fontSize: '0.9375rem' }}>Creating a professional complaint statement from your details...</p>
                                    </motion.div>
                                )}

                                {/* ═══ PREVIEW VIEW ═══ */}
                                {step === 'preview' && (
                                    <motion.div
                                        key="preview"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                                    >
                                        {/* Complaint info summary */}
                                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', padding: '1rem 1.25rem', background: '#f0fdf4', borderRadius: '0.75rem', border: '1px solid #bbf7d0' }}>
                                            <div style={{ fontSize: '0.8125rem', color: '#16a34a' }}>
                                                <strong>From:</strong> {formData.name} • {formData.phone}
                                            </div>
                                            <div style={{ fontSize: '0.8125rem', color: '#16a34a' }}>
                                                <strong>Issue:</strong> {issueLabels[formData.issueType] || formData.issueType}
                                            </div>
                                            <div style={{ fontSize: '0.8125rem', color: '#16a34a' }}>
                                                <strong>Ward:</strong> {formData.ward}
                                            </div>
                                        </div>

                                        {/* Show image if attached */}
                                        {imagePreview && (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }}>
                                                <img src={imagePreview} alt="Attached" style={{ width: '5rem', height: '4rem', objectFit: 'cover', borderRadius: '0.5rem' }} />
                                                <span style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 600 }}>📎 Photo attached to complaint</span>
                                            </div>
                                        )}

                                        {/* The AI-generated letter (editable) */}
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                                <label className="form-label" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                                    <Sparkles size={14} style={{ color: '#10B981' }} /> AI-Drafted Complaint Statement
                                                </label>
                                                <span style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                                                    <Edit3 size={12} style={{ display: 'inline', marginRight: '0.25rem' }} />
                                                    Editable
                                                </span>
                                            </div>
                                            <textarea
                                                value={complaintLetter}
                                                onChange={(e) => setComplaintLetter(e.target.value)}
                                                rows={12}
                                                className="form-input"
                                                style={{ lineHeight: 1.8, fontSize: '0.9375rem', fontFamily: "'Georgia', serif" }}
                                            />
                                        </div>

                                        {/* Action buttons */}
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button
                                                type="button"
                                                onClick={() => setStep('form')}
                                                style={{
                                                    flex: 1, padding: '1rem',
                                                    background: '#f1f5f9', color: '#475569',
                                                    fontWeight: 700, fontSize: '0.9375rem',
                                                    borderRadius: '0.75rem', border: 'none',
                                                    cursor: 'pointer', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    gap: '0.5rem', transition: 'all 0.2s'
                                                }}
                                                className="back-btn"
                                            >
                                                <ArrowLeft size={18} /> Go Back & Edit Details
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleFinalSubmit}
                                                disabled={step === 'submitting'}
                                                style={{
                                                    flex: 1, padding: '1rem',
                                                    background: '#10B981', color: '#fff',
                                                    fontWeight: 800, fontSize: '1rem',
                                                    borderRadius: '0.75rem', border: 'none',
                                                    cursor: 'pointer', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                    gap: '0.5rem', transition: 'all 0.3s'
                                                }}
                                                className="submit-btn"
                                            >
                                                <Send size={18} /> Submit Complaint
                                            </button>
                                        </div>
                                    </motion.div>
                                )}

                                {/* ═══ FORM VIEW (Step 1) ═══ */}
                                {step === 'form' && (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={generateComplaintLetter}
                                        style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                                    >
                                        {/* Image Upload & AI Scan Section */}
                                        <div style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: '1rem', border: '2px dashed #cbd5e1', textAlign: 'center', position: 'relative' }}>
                                            <input 
                                                type="file" 
                                                accept="image/*" 
                                                ref={fileInputRef} 
                                                onChange={handleImageSelect} 
                                                style={{ display: 'none' }} 
                                            />
                                            
                                            {!imagePreview ? (
                                                <div onClick={() => fileInputRef.current.click()} style={{ cursor: 'pointer', padding: '1rem' }}>
                                                    <div style={{ width: '3.5rem', height: '3.5rem', background: 'rgba(16,185,129,0.1)', color: '#10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                                        <Camera size={28} />
                                                    </div>
                                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.25rem' }}>Upload Photo</h3>
                                                    <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Our AI will scan the image and auto-fill your complaint details.</p>
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                                    <div style={{ position: 'relative', width: '12rem', height: '9rem' }}>
                                                        <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }} />
                                                        <button type="button" onClick={removeImage} style={{ position: 'absolute', top: '-0.5rem', right: '-0.5rem', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '50%', width: '1.75rem', height: '1.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <X size={14} />
                                                        </button>
                                                    </div>
                                                    
                                                    <div style={{ flex: 1, textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '9rem' }}>
                                                        {isAnalyzing ? (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#10B981', fontWeight: 600 }}>
                                                                <Loader2 size={24} className="animate-spin" />
                                                                AI Analyzing Photo...
                                                            </div>
                                                        ) : (
                                                            <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                                                                    <Sparkles size={16} /> Analysis Complete
                                                                </div>
                                                                <p style={{ fontSize: '0.9375rem', color: '#475569', lineHeight: 1.5 }}>
                                                                    We've categorized this as <strong style={{ color: '#0f172a' }}>{formData.issueType || 'an issue'}</strong> and drafted a description below using Vision AI.
                                                                </p>
                                                            </motion.div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                            <div>
                                                <label className="form-label">Full Name (Profile) *</label>
                                                <input required readOnly type="text" value={formData.name || 'Sign in to report'} placeholder="John Doe" className="form-input bg-slate-100 cursor-not-allowed opacity-75" title="Name is locked to your profile." />
                                            </div>
                                            <div>
                                                <label className="form-label">Phone Number *</label>
                                                <input required readOnly type="tel" value={formData.phone} className="form-input bg-slate-100 cursor-not-allowed opacity-75" placeholder="+91 98765 43210" title="Phone is locked to your profile." />
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                            <div>
                                                <label className="form-label">Issue Type *</label>
                                                <select className="form-input" required value={formData.issueType} onChange={e => setFormData({...formData, issueType: e.target.value})}>
                                                    <option value="" disabled>Select an issue...</option>
                                                    <option value="missed">Missed Truck Collection</option>
                                                    <option value="overflow">Overflowing Public Bin</option>
                                                    <option value="illegal">Illegal Dumping</option>
                                                    <option value="complaints">General Complaints</option>
                                                </select>
                                            </div>
                                            <div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                                                    <label className="form-label" style={{ marginBottom: 0 }}>Ward / Locality *</label>
                                                    <button 
                                                        type="button" 
                                                        onClick={async () => {
                                                            if (!navigator.geolocation) return alert('Geolocation is not supported by your browser');
                                                            setFormData(p => ({...p, ward: 'Detecting...'}));
                                                            navigator.geolocation.getCurrentPosition(async (position) => {
                                                                const { latitude, longitude } = position.coords;
                                                                try {
                                                                    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
                                                                    let address = null;
                                                                    let detectedState = '';
                                                                    let detectedDistrict = '';
                                                                    
                                                                    if (apiKey && apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY') {
                                                                        const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`);
                                                                        const data = await res.json();
                                                                        if (data.results?.[0]) {
                                                                            address = data.results[0].formatted_address;
                                                                            const components = data.results[0].address_components;
                                                                            const stateComp = components.find(c => c.types.includes('administrative_area_level_1'));
                                                                            const distComp = components.find(c => c.types.includes('administrative_area_level_3') || c.types.includes('administrative_area_level_2'));
                                                                            if (stateComp) detectedState = stateComp.long_name;
                                                                            if (distComp) detectedDistrict = distComp.long_name;
                                                                        }
                                                                    } else {
                                                                        // Fallback to Free OSM if Google Map key is missing
                                                                        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                                                                        const data = await res.json();
                                                                        if (data.display_name) {
                                                                            address = data.display_name;
                                                                            detectedState = data.address?.state || '';
                                                                            detectedDistrict = data.address?.state_district || data.address?.county || data.address?.city || '';
                                                                        }
                                                                    }
                                                                    
                                                                    if (address) {
                                                                        // Clean up long addresses for ui
                                                                        const parts = address.split(',');
                                                                        const cleanAddress = parts.length > 2 ? `${parts[0]}, ${parts[1]}`.trim() : address;
                                                                        setFormData(p => ({...p, ward: cleanAddress, state: detectedState, district: detectedDistrict }));
                                                                    } else {
                                                                        setFormData(p => ({...p, ward: '', state: '', district: '' }));
                                                                    }
                                                                } catch (error) {
                                                                    console.error('Geocoding error', error);
                                                                    setFormData(p => ({...p, ward: '', state: '', district: '' }));
                                                                    alert('Failed to detect location.');
                                                                }
                                                            }, () => {
                                                                setFormData(p => ({...p, ward: '', state: '', district: '' }));
                                                                alert('Location access denied.');
                                                            });
                                                        }}
                                                        style={{ 
                                                            background: '#f8fafc', color: '#3b82f6', border: '1px solid #bfdbfe', 
                                                            borderRadius: '9999px', padding: '0.25rem 0.625rem', fontSize: '0.6875rem', 
                                                            fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem', cursor: 'pointer' 
                                                        }}
                                                    >
                                                        <MapPin size={12} /> Auto Detect
                                                    </button>
                                                </div>
                                                <input required type="text" value={formData.ward} onChange={e => setFormData({...formData, ward: e.target.value})} placeholder="e.g. Karol Bagh (Ward 85)" className="form-input" />
                                                {(formData.state || formData.district) && (
                                                    <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.375rem', fontWeight: 500 }}>
                                                        <MapPin size={10} style={{ display: 'inline', marginRight: '0.25rem' }} />
                                                        Detected: {formData.district ? `${formData.district}, ` : ''}{formData.state} — Routing complaint appropriately.
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Description with Voice Dictation */}
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem' }}>
                                                <label className="form-label" style={{ marginBottom: 0 }}>Brief Description *</label>
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button 
                                                        type="button" 
                                                        onClick={enhanceText}
                                                        disabled={isDrafting || !formData.description.trim()}
                                                        style={{ 
                                                            background: '#f8fafc', 
                                                            color: '#10B981', 
                                                            border: '1px solid #10B981', 
                                                            borderRadius: '9999px', 
                                                            padding: '0.375rem 0.75rem', 
                                                            fontSize: '0.75rem', 
                                                            fontWeight: 700, 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: '0.375rem', 
                                                            cursor: (isDrafting || !formData.description.trim()) ? 'not-allowed' : 'pointer',
                                                            opacity: (isDrafting || !formData.description.trim()) ? 0.6 : 1,
                                                            transition: 'all 0.2s'
                                                        }}
                                                    >
                                                        {isDrafting ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                                                        {isDrafting ? 'Polishing...' : 'Polish Text'}
                                                    </button>
                                                    <button 
                                                        type="button" 
                                                        onClick={toggleRecording} 
                                                        style={{ 
                                                            background: isRecording ? '#ef4444' : '#f1f5f9', 
                                                            color: isRecording ? '#fff' : '#64748b', 
                                                            border: 'none', 
                                                            borderRadius: '9999px', 
                                                            padding: '0.375rem 0.75rem', 
                                                            fontSize: '0.75rem', 
                                                            fontWeight: 700, 
                                                            display: 'flex', 
                                                            alignItems: 'center', 
                                                            gap: '0.375rem', 
                                                            cursor: 'pointer',
                                                            transition: 'all 0.2s'
                                                        }}
                                                    >
                                                        {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
                                                        {isRecording ? 'Listening...' : 'Dictate'}
                                                    </button>
                                                </div>
                                            </div>
                                            <div style={{ position: 'relative' }}>
                                                <textarea required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Briefly describe your issue or use the mic to dictate. AI will draft a full formal letter from this." rows={4} className="form-input" style={{ borderColor: isRecording ? '#ef4444' : '#cbd5e1' }}></textarea>
                                                {isRecording && (
                                                    <span className="pulse-ring" style={{ position: 'absolute', top: '1rem', right: '1rem', width: '0.75rem', height: '0.75rem', borderRadius: '50%', background: '#ef4444' }}></span>
                                                )}
                                            </div>
                                            <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.375rem', fontStyle: 'italic' }}>
                                                💡 Just give a rough idea — AI will generate a full formal complaint letter in the next step.
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isAnalyzing}
                                            style={{
                                                marginTop: '0.5rem',
                                                padding: '1rem',
                                                background: isAnalyzing ? '#94a3b8' : 'linear-gradient(135deg, #10B981, #059669)',
                                                color: '#fff',
                                                fontWeight: 800,
                                                fontSize: '1rem',
                                                borderRadius: '0.75rem',
                                                border: 'none',
                                                cursor: isAnalyzing ? 'not-allowed' : 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '0.5rem',
                                                transition: 'all 0.3s'
                                            }}
                                            className="submit-btn"
                                        >
                                            <Sparkles size={20} />
                                            Generate AI Complaint Letter →
                                        </button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </section>

            
        </PageTransition>
    );
}
