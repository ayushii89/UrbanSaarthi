import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Phone, MapPin, FileText, Clock, Activity, CheckCircle2, AlertTriangle, LogOut, Shield, Stethoscope, ClipboardList, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { ref, onValue, set, query, orderByChild, equalTo, get } from 'firebase/database';

const STATUS_COLORS = {
    submitted: { bg: '#fffbeb', color: '#92400e', border: '#fde68a', label: 'Submitted' },
    under_review: { bg: '#eff6ff', color: '#1e40af', border: '#bfdbfe', label: 'Under Review' },
    resolved: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0', label: 'Resolved' },
    pending: { bg: '#fffbeb', color: '#92400e', border: '#fde68a', label: 'Pending' },
    completed: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0', label: 'Completed' },
};

function formatTimestamp(ts) {
    if (!ts) return '-';
    const d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

export default function ProfilePage() {
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [citizen, setCitizen] = useState({
        name: 'Rahul Sharma',
        phone: '+91 98765 43210',
        email: 'rahul.sharma@example.com',
        age: 28,
        bloodGroup: 'O+',
        address: 'Sector 15, Rohini, Delhi',
        aadhaar: 'XXXX XXXX 1234',
        ward: 'Ward 42, North Delhi',
        lastLogin: Date.now(),
    });
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [loginForm, setLoginForm] = useState({ name: '', phone: '', email: '', age: '', bloodGroup: '', address: '', aadhaar: '' });
    const [loginError, setLoginError] = useState('');
    const [activeTab, setActiveTab] = useState('complaints');
    const [complaints, setComplaints] = useState([
        { ticketId: 'CMP-1024', issueType: 'Street Light', issueLabel: 'Street Light Not Working', status: 'under_review', description: 'The street light near Mother Dairy has been flickering for 3 days.', ward: 'Ward 42', department: 'Electrical', createdAt: Date.now() - 172800000 },
        { ticketId: 'CMP-0988', issueType: 'Waste Management', issueLabel: 'Garbage Collection Delay', status: 'resolved', description: 'Garbage truck did not arrive for the last two days.', ward: 'Ward 42', department: 'Sanitation', createdAt: Date.now() - 432000000 }
    ]);
    const [medicalReports, setMedicalReports] = useState([
        { reportId: 'MR-X782', hospital: 'Safdarjung Hospital', reportType: 'Blood Test (CBC)', doctorName: 'Dr. Anita Sharma', status: 'completed', notes: 'All parameters within normal range.', createdAt: Date.now() - 259200000 },
        { reportId: 'MR-Y219', hospital: 'AIIMS Delhi', reportType: 'Chest X-Ray', doctorName: 'Dr. Rajesh Kumar', status: 'pending', notes: 'Awaiting radiologist review.', createdAt: Date.now() - 86400000 }
    ]);
    const [aiInsights, setAiInsights] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Complaint Resolved', message: 'Your complaint CMP-0988 has been resolved.', time: '2h ago', unread: true },
        { id: 2, title: 'New Medical Report', message: 'Your CBC report is now available.', time: '1d ago', unread: false },
        { id: 3, title: 'Ward Update', message: 'Special cleanup drive scheduled for Ward 42 this Sunday.', time: '2d ago', unread: false }
    ]);
    const [sosActive, setSosActive] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [selectedReport, setSelectedReport] = useState(null);

    // Check for existing session
    useEffect(() => {
        const saved = localStorage.getItem('urbansaarthi_citizen');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setCitizen(data);
                setIsLoggedIn(true);
            } catch { /* ignore */ }
        }
    }, []);

    // Load complaints when logged in
    useEffect(() => {
        if (!citizen?.phone) return;

        // Listen to complaints
        const complaintsRef = ref(db, 'complaints');
        const unsubComplaints = onValue(complaintsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) { setComplaints([]); return; }
            const list = Object.values(data)
                .filter(c => c.citizenPhone === citizen.phone)
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            setComplaints(list);
        });

        // Listen to medical reports
        const reportsRef = ref(db, 'medicalReports');
        const unsubReports = onValue(reportsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) { setMedicalReports([]); return; }
            const list = Object.values(data)
                .filter(r => r.citizenPhone === citizen.phone)
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            setMedicalReports(list);
        });

        return () => {
            unsubComplaints();
            unsubReports();
        };
    }, [citizen]);

    const handleLogin = async (e) => {
        e.preventDefault();
        const { name, phone, email, age, bloodGroup, address, aadhaar } = loginForm;
        if (!name || !phone) {
            setLoginError('Please enter name and phone number.');
            return;
        }
        if (!age) {
            setLoginError('Please enter your age.');
            return;
        }
        if (!bloodGroup) {
            setLoginError('Please select your blood group.');
            return;
        }

        const citizenData = {
            name,
            phone,
            email: email || 'Not provided',
            age: parseInt(age) || 0,
            bloodGroup,
            address: address || 'Not provided',
            aadhaar: aadhaar || 'Not provided',
            ward: 'Auto-detected',
            lastLogin: Date.now(),
        };

        // Save to Firebase
        try {
            await set(ref(db, `citizens/${phone.replace(/\D/g, '')}`), citizenData);
        } catch (err) {
            console.error('Firebase save error:', err);
        }

        // Save to localStorage
        localStorage.setItem('urbansaarthi_citizen', JSON.stringify(citizenData));
        setCitizen(citizenData);
        setIsLoggedIn(true);
        setLoginError('');

        // Seed sample medical reports if none exist
        seedSampleData(phone);
    };

    const seedSampleData = async (phone) => {
        try {
            const reportsSnap = await get(ref(db, 'medicalReports'));
            const existing = reportsSnap.val();
            const hasReports = existing && Object.values(existing).some(r => r.citizenPhone === phone);

            if (!hasReports) {
                const sampleReports = [
                    {
                        reportId: `MR-${Date.now().toString(36).toUpperCase()}-A1`,
                        citizenPhone: phone,
                        citizenName: loginForm.name,
                        hospital: 'Safdarjung Hospital',
                        reportType: 'Blood Test (CBC)',
                        doctorName: 'Dr. Anita Sharma',
                        status: 'completed',
                        notes: 'All parameters within normal range. Haemoglobin: 14.2 g/dL. WBC: 7,200/μL. Platelets: 2.5 Lakhs.',
                        createdAt: Date.now() - 86400000 * 3,
                    },
                    {
                        reportId: `MR-${Date.now().toString(36).toUpperCase()}-B2`,
                        citizenPhone: phone,
                        citizenName: loginForm.name,
                        hospital: 'AIIMS Delhi',
                        reportType: 'Chest X-Ray',
                        doctorName: 'Dr. Rajesh Kumar',
                        status: 'pending',
                        notes: 'Awaiting radiologist review. Expected by 12 Mar 2026.',
                        createdAt: Date.now() - 86400000,
                    },
                    {
                        reportId: `MR-${Date.now().toString(36).toUpperCase()}-C3`,
                        citizenPhone: phone,
                        citizenName: loginForm.name,
                        hospital: 'GTB Hospital',
                        reportType: 'ECG Report',
                        doctorName: 'Dr. Priya Verma',
                        status: 'completed',
                        notes: 'Normal sinus rhythm. No abnormalities detected. Heart rate: 72 bpm.',
                        createdAt: Date.now() - 86400000 * 7,
                    },
                ];
                for (const report of sampleReports) {
                    await set(ref(db, `medicalReports/${report.reportId}`), report);
                }
            }
        } catch (err) {
            console.error('Seeding error:', err);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        // Reset to initial dummy or empty as needed
    };

    const handleSaveProfile = async (e) => {
        if (e) e.preventDefault();
        try {
            await set(ref(db, `citizens/${citizen.phone.replace(/\D/g, '')}`), citizen);
            localStorage.setItem('urbansaarthi_citizen', JSON.stringify(citizen));
        } catch (err) {
            console.error('Save error', err);
        }
        setIsEditingProfile(false);
    };

    const triggerSOS = () => {
        setSosActive(true);
        const newNotif = {
            id: Date.now(),
            title: 'SOS ALERT SENT',
            message: 'Emergency services have been notified of your location.',
            time: 'Just now',
            unread: true
        };
        setNotifications([newNotif, ...notifications]);
        setTimeout(() => setSosActive(false), 3000);
    };

    const generateAIInsights = useCallback(() => {
        setIsAnalyzing(true);
        // Simulate AI processing delay
        setTimeout(() => {
            const hasComplaints = complaints.length > 0;
            const hasReports = medicalReports.length > 0;

            let insightData = {
                score: 85,
                status: 'Excellent',
                summary: 'Your civic engagement and health records are well maintained.',
                recommendations: []
            };

            if (hasComplaints && hasReports) {
                insightData.summary = `We've analyzed your ${complaints.length} civic complaints and ${medicalReports.length} medical reports.`;
                insightData.recommendations = [
                    "You have recent medical reports available. Please review them with your doctor.",
                    `You've been active in reporting issues in ${citizen?.ward || 'your area'}. Keep it up!`,
                    "Consider visiting the Blood Bank portal to see if you can donate and save a life."
                ];
            } else if (hasComplaints) {
                insightData.summary = `You are highly engaged! We see ${complaints.length} recent complaints registered.`;
                insightData.recommendations = [
                    `Your reports help keep ${citizen?.ward || 'your area'} clean and safe.`,
                    "Most of your complaints are being processed by the municipal authorities.",
                    "Did you know? You can link your health records here as well!"
                ];
            } else if (hasReports) {
                insightData.summary = `We found ${medicalReports.length} medical reports linked to your profile via UrbanSaarthi Health.`;
                insightData.recommendations = [
                    "Regular health checkups are vital. Your recent tests look mostly normal.",
                    "Stay hydrated and avoid high-pollution areas based on current city air quality.",
                    "Engage more with your city by reporting civic issues around you."
                ];
            } else {
                insightData.summary = "Welcome to UrbanSaarthi! You haven't filed any complaints or linked medical records yet.";
                insightData.recommendations = [
                    "Try filing a complaint if you see a civic issue.",
                    "Visit a registered government hospital to have your records synced here.",
                    "Explore the live map to track garbage trucks in your ward."
                ];
            }

            setAiInsights(insightData);
            setIsAnalyzing(false);
        }, 2000);
    }, [complaints, medicalReports, citizen]);

    // Generate insights when data loads or citizen changes
    useEffect(() => {
        if (isLoggedIn && citizen) {
            generateAIInsights();
        }
    }, [isLoggedIn, citizen, complaints.length, medicalReports.length]);


    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                            <User style={{ width: '0.875rem', height: '0.875rem' }} /> Citizen Profile
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            Your{' '}
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dashboard</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            {isLoggedIn ? 'View your complaint history, medical reports, and all civic activity in one place.' : 'Sign in to access your personal civic dashboard.'}
                        </p>
                    </motion.div>
                </div>
            </section>

            <section style={{ paddingBottom: '6rem' }}>
                <div style={{ maxWidth: '60rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <AnimatePresence mode="wait">
                        {!isLoggedIn ? (
                            /* ═══ LOGIN ═══ */
                            <motion.div key="login" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                <div style={{ maxWidth: '28rem', margin: '0 auto', background: '#fff', borderRadius: '1.5rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.05)' }}>
                                    <div style={{ padding: '2.5rem 2.5rem 2rem', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', textAlign: 'center' }}>
                                        <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                                            <User style={{ width: '2rem', height: '2rem' }} />
                                        </div>
                                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Citizen Registration</h2>
                                        <p style={{ fontSize: '0.8125rem', opacity: 0.9, marginTop: '0.375rem' }}>Fill in your details to access the dashboard</p>
                                    </div>

                                    <form onSubmit={handleLogin} style={{ padding: '2rem 2.5rem 2.5rem' }}>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={labelStyle}>Full Name *</label>
                                            <input required type="text" value={loginForm.name} onChange={e => setLoginForm(p => ({ ...p, name: e.target.value }))} placeholder="Your full name" style={inputStyle} />
                                        </div>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={labelStyle}>Phone Number *</label>
                                            <input required type="tel" value={loginForm.phone} onChange={e => setLoginForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 98765 43210" style={inputStyle} />
                                        </div>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={labelStyle}>Email <span style={{ fontWeight: 500, opacity: 0.6, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                                            <input type="email" value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))} placeholder="yourname@email.com" style={inputStyle} />
                                        </div>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                            <div>
                                                <label style={labelStyle}>Age *</label>
                                                <input required type="number" min="1" max="120" value={loginForm.age} onChange={e => setLoginForm(p => ({ ...p, age: e.target.value }))} placeholder="25" style={inputStyle} />
                                            </div>
                                            <div>
                                                <label style={labelStyle}>Blood Group *</label>
                                                <select required value={loginForm.bloodGroup} onChange={e => setLoginForm(p => ({ ...p, bloodGroup: e.target.value }))} style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}>
                                                    <option value="">Select</option>
                                                    <option value="A+">A+</option>
                                                    <option value="A-">A-</option>
                                                    <option value="B+">B+</option>
                                                    <option value="B-">B-</option>
                                                    <option value="AB+">AB+</option>
                                                    <option value="AB-">AB-</option>
                                                    <option value="O+">O+</option>
                                                    <option value="O-">O-</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div style={{ marginBottom: '1rem' }}>
                                            <label style={labelStyle}>Address <span style={{ fontWeight: 500, opacity: 0.6, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                                            <input type="text" value={loginForm.address} onChange={e => setLoginForm(p => ({ ...p, address: e.target.value }))} placeholder="Your address" style={inputStyle} />
                                        </div>
                                        <div style={{ marginBottom: '1.5rem' }}>
                                            <label style={labelStyle}>Aadhaar No. <span style={{ fontWeight: 500, opacity: 0.6, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                                            <input type="text" maxLength={14} value={loginForm.aadhaar} onChange={e => setLoginForm(p => ({ ...p, aadhaar: e.target.value }))} placeholder="XXXX XXXX XXXX" style={inputStyle} />
                                        </div>

                                        {loginError && (
                                            <div style={{ padding: '0.75rem 1rem', borderRadius: '0.75rem', background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: '0.8125rem', fontWeight: 600, marginBottom: '1rem' }}>{loginError}</div>
                                        )}

                                        <button type="submit" style={btnPrimary}>
                                            <Shield style={{ width: '1.125rem', height: '1.125rem' }} />
                                            Register & Sign In
                                        </button>
                                    </form>
                                </div>
                            </motion.div>
                        ) : (
                            /* ═══ DASHBOARD ═══ */
                            <motion.div key="dashboard" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                                {/* Profile Card */}
                                <div style={{ borderRadius: '1.25rem', overflow: 'hidden', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', boxShadow: '0 10px 30px rgba(16,185,129,0.25)', marginBottom: '1.5rem' }}>
                                    <div style={{ padding: '2rem 2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                                        <div style={{ width: '4.5rem', height: '4.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 900, flexShrink: 0 }}>
                                            {citizen.name?.charAt(0).toUpperCase() || 'U'}
                                        </div>
                                        <div style={{ flex: 1, minWidth: '200px' }}>
                                            {isEditingProfile ? (
                                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                                                    <input value={citizen.name} onChange={e => setCitizen({ ...citizen, name: e.target.value })} style={{ ...miniInputStyle }} placeholder="Name" />
                                                    <input value={citizen.phone} onChange={e => setCitizen({ ...citizen, phone: e.target.value })} style={{ ...miniInputStyle }} placeholder="Phone" />
                                                    <input value={citizen.email} onChange={e => setCitizen({ ...citizen, email: e.target.value })} style={{ ...miniInputStyle }} placeholder="Email" />
                                                    <select value={citizen.bloodGroup} onChange={e => setCitizen({ ...citizen, bloodGroup: e.target.value })} style={{ ...miniInputStyle }}>
                                                        <option value="A+">A+</option><option value="A-">A-</option><option value="B+">B+</option><option value="B-">B-</option><option value="O+">O+</option><option value="O-">O-</option><option value="AB+">AB+</option><option value="AB-">AB-</option>
                                                    </select>
                                                    <button onClick={handleSaveProfile} style={{ gridColumn: '1 / -1', padding: '0.5rem', background: '#fff', color: '#10B981', border: 'none', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer', marginTop: '0.5rem' }}>
                                                        Save Changes
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.375rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        {citizen.name}
                                                        <button onClick={() => setIsEditingProfile(true)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', opacity: 0.7 }}><FileText size={16} /></button>
                                                    </h2>
                                                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.8125rem', opacity: 0.9 }}>
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                            <Phone style={{ width: '0.875rem', height: '0.875rem' }} /> {citizen.phone}
                                                        </span>
                                                        {citizen.email && (
                                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                ✉️ {citizen.email}
                                                            </span>
                                                        )}
                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                            🩸 {citizen.bloodGroup}
                                                        </span>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                                            {/* Notification Bell */}
                                            <div style={{ position: 'relative' }}>
                                                <button onClick={() => setShowNotifications(!showNotifications)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: '3rem', height: '3rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                                    <AlertTriangle size={20} />
                                                    {notifications.some(n => n.unread) && <span style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', width: '0.75rem', height: '0.75rem', background: '#ef4444', borderRadius: '50%', border: '2px solid #059669' }} />}
                                                </button>
                                                <AnimatePresence>
                                                    {showNotifications && (
                                                        <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} style={{ position: 'absolute', top: '3.5rem', right: 0, width: '20rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', z_index: 100, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                                                            <div style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                                <span style={{ fontWeight: 700, color: '#0f172a' }}>Notifications</span>
                                                                <button onClick={() => setShowNotifications(false)} style={{ color: '#64748b', fontSize: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}>Close</button>
                                                            </div>
                                                            <div style={{ maxHeight: '20rem', overflowY: 'auto' }}>
                                                                {notifications.map(n => (
                                                                    <div key={n.id} style={{ padding: '1rem', borderBottom: '1px solid #f1f5f9', background: n.unread ? '#f0fdf4' : '#fff' }}>
                                                                        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>{n.title}</div>
                                                                        <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>{n.message}</div>
                                                                        <div style={{ fontSize: '0.625rem', color: '#94a3b8', marginTop: '0.5rem' }}>{n.time}</div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            {/* SOS Button */}
                                            <motion.button
                                                onClick={triggerSOS}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                animate={sosActive ? { backgroundColor: '#dc2626', scale: [1, 1.1, 1] } : {}}
                                                style={{ background: '#ef4444', border: 'none', borderRadius: '0.75rem', padding: '0.75rem 1.5rem', color: '#fff', fontWeight: 900, fontSize: '0.875rem', cursor: 'pointer', boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                            >
                                                <Shield size={18} fill="currentColor" />
                                                SOS
                                            </motion.button>

                                            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.75rem', padding: '0.75rem 1rem', textAlign: 'center', minWidth: '80px' }}>
                                                <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>{complaints.length}</p>
                                                <p style={{ fontSize: '0.625rem', opacity: 0.8, fontWeight: 600, textTransform: 'uppercase' }}>Complaints</p>
                                            </div>
                                            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.75rem', padding: '0.75rem 1rem', textAlign: 'center', minWidth: '80px' }}>
                                                <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>{medicalReports.length}</p>
                                                <p style={{ fontSize: '0.625rem', opacity: 0.8, fontWeight: 600, textTransform: 'uppercase' }}>Reports</p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Additional info row */}
                                    <div style={{ padding: '0 2.5rem 1.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.8125rem', opacity: 0.85 }}>
                                        {citizen.age > 0 && (
                                            <span>🎂 Age: {citizen.age}</span>
                                        )}
                                        {citizen.address && citizen.address !== 'Not provided' && (
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <MapPin style={{ width: '0.75rem', height: '0.75rem' }} /> {citizen.address}
                                            </span>
                                        )}
                                        {citizen.aadhaar && citizen.aadhaar !== 'Not provided' && (
                                            <span>🆔 Aadhaar: ••••{citizen.aadhaar.slice(-4)}</span>
                                        )}
                                    </div>
                                </div>

                                {/* Tabs */}
                                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                                    {[
                                        { id: 'complaints', label: 'Complaints', icon: <ClipboardList style={{ width: '1rem', height: '1rem' }} />, count: complaints.length },
                                        { id: 'medical', label: 'Medical Reports', icon: <Stethoscope style={{ width: '1rem', height: '1rem' }} />, count: medicalReports.length },
                                        { id: 'insights', label: 'AI Insights ✨', icon: <Activity style={{ width: '1rem', height: '1rem' }} />, count: null },
                                        { id: 'stats', label: 'Overview ✨', icon: <Activity style={{ width: '1rem', height: '1rem' }} />, count: null },
                                    ].map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            style={{
                                                padding: '0.75rem 1.25rem', borderRadius: '0.75rem',
                                                border: activeTab === tab.id ? '2px solid #10B981' : '1.5px solid #e2e8f0',
                                                background: activeTab === tab.id ? '#f0fdf4' : '#fff',
                                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
                                                fontSize: '0.875rem', fontWeight: 700,
                                                color: activeTab === tab.id ? '#10B981' : '#64748b',
                                                transition: 'all 0.2s',
                                            }}
                                        >
                                            {tab.icon} {tab.label}
                                            {tab.count !== null && (
                                                <span style={{
                                                    fontSize: '0.6875rem', fontWeight: 800, padding: '0.125rem 0.5rem',
                                                    borderRadius: '9999px',
                                                    background: activeTab === tab.id ? '#10B981' : '#e2e8f0',
                                                    color: activeTab === tab.id ? '#fff' : '#64748b',
                                                }}>{tab.count}</span>
                                            )}
                                        </button>
                                    ))}

                                    <button onClick={handleLogout} style={{
                                        marginLeft: 'auto', padding: '0.75rem 1.25rem', borderRadius: '0.75rem',
                                        border: '1.5px solid #fecaca', background: '#fff', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem',
                                        fontWeight: 700, color: '#ef4444', transition: 'all 0.2s',
                                    }}>
                                        <LogOut style={{ width: '1rem', height: '1rem' }} /> Logout
                                    </button>
                                </div>

                                {/* Tab Content */}
                                <AnimatePresence mode="wait">
                                    {activeTab === 'complaints' && (
                                        <motion.div key="complaints-tab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            {complaints.length === 0 ? (
                                                <div style={{ textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '1.25rem', border: '1px solid #f1f5f9' }}>
                                                    <ClipboardList style={{ width: '3rem', height: '3rem', color: '#cbd5e1', margin: '0 auto 1rem' }} />
                                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#334155', marginBottom: '0.5rem' }}>No Complaints Yet</h3>
                                                    <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>File your first complaint from the Complaint page.</p>
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                    {complaints.map(c => {
                                                        const sc = STATUS_COLORS[c.status] || STATUS_COLORS.submitted;
                                                        return (
                                                            <div key={c.ticketId} onClick={() => setSelectedComplaint(c)} style={{ background: '#fff', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer', transition: 'transform 0.2s' }}>
                                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                                                    <span style={{ fontFamily: 'monospace', fontSize: '0.8125rem', fontWeight: 700, color: '#1e293b' }}>{c.ticketId}</span>
                                                                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.6875rem', fontWeight: 700, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>{sc.label}</span>
                                                                </div>
                                                                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.375rem' }}>{c.issueLabel || c.issueType}</h4>
                                                                <p style={{ fontSize: '0.8125rem', color: '#64748b', lineHeight: 1.6, margin: '0 0 0.75rem' }}>{c.description?.substring(0, 150)}{c.description?.length > 150 ? '...' : ''}</p>
                                                                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.75rem', color: '#94a3b8' }}>
                                                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                        <MapPin style={{ width: '0.75rem', height: '0.75rem' }} /> {c.ward}
                                                                    </span>
                                                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                        <Clock style={{ width: '0.75rem', height: '0.75rem' }} /> {formatTimestamp(c.createdAt)}
                                                                    </span>
                                                                    {c.department && (
                                                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                                            <FileText style={{ width: '0.75rem', height: '0.75rem' }} /> {c.department}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}

                                    {activeTab === 'medical' && (
                                        <motion.div key="medical-tab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            {medicalReports.length === 0 ? (
                                                <div style={{ textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '1.25rem', border: '1px solid #f1f5f9' }}>
                                                    <Stethoscope style={{ width: '3rem', height: '3rem', color: '#cbd5e1', margin: '0 auto 1rem' }} />
                                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#334155', marginBottom: '0.5rem' }}>No Medical Reports</h3>
                                                    <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Your medical reports from government hospitals will appear here.</p>
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                    {medicalReports.map(r => {
                                                        const sc = STATUS_COLORS[r.status] || STATUS_COLORS.pending;
                                                        return (
                                                            <div key={r.reportId} onClick={() => setSelectedReport(r)} style={{ background: '#fff', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', cursor: 'pointer', transition: 'transform 0.2s' }}>
                                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                                        <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.625rem', background: r.status === 'completed' ? '#f0fdf4' : '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                            {r.status === 'completed' ? <CheckCircle2 style={{ width: '1.25rem', height: '1.25rem', color: '#16a34a' }} /> : <Clock style={{ width: '1.25rem', height: '1.25rem', color: '#f59e0b' }} />}
                                                                        </div>
                                                                        <div>
                                                                            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>{r.reportType}</h4>
                                                                            <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>{r.reportId}</p>
                                                                        </div>
                                                                    </div>
                                                                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.6875rem', fontWeight: 700, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>{sc.label}</span>
                                                                </div>

                                                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                                                    <div>
                                                                        <p style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.125rem' }}>Hospital</p>
                                                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{r.hospital}</p>
                                                                    </div>
                                                                    <div>
                                                                        <p style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.125rem' }}>Doctor</p>
                                                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{r.doctorName}</p>
                                                                    </div>
                                                                    <div>
                                                                        <p style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.125rem' }}>Date</p>
                                                                        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1e293b' }}>{formatTimestamp(r.createdAt)}</p>
                                                                    </div>
                                                                </div>

                                                                {r.notes && (
                                                                    <div style={{ padding: '0.875rem 1rem', borderRadius: '0.75rem', background: '#f8fafc', border: '1px solid #f1f5f9', fontSize: '0.8125rem', color: '#475569', lineHeight: 1.6 }}>
                                                                        <span style={{ fontWeight: 700, color: '#334155' }}>Notes: </span>{r.notes}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}

                                    {activeTab === 'insights' && (
                                        <motion.div key="insights-tab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            <div style={{ background: '#fff', borderRadius: '1.25rem', border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', position: 'relative', overflow: 'hidden' }}>
                                                {/* Decorative AI Background Gradient */}
                                                <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle at center, rgba(16,185,129,0.05) 0%, transparent 60%)', zIndex: 0, animation: 'spin 20s linear infinite' }} />

                                                <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                            <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '1rem', background: 'linear-gradient(135deg, #10B981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 14px rgba(16,185,129,0.4)', position: 'relative' }}>
                                                                <Activity style={{ width: '1.75rem', height: '1.75rem' }} />
                                                                {isAnalyzing && (
                                                                    <span style={{ position: 'absolute', top: '-0.25rem', right: '-0.25rem', display: 'flex', height: '0.75rem', width: '0.75rem' }}>
                                                                        <span style={{ animate: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite', position: 'absolute', inlineFlex: 'flex', height: '100%', width: '100%', borderRadius: '50%', background: '#fbbf24', opacity: 0.75 }}></span>
                                                                        <span style={{ position: 'relative', inlineFlex: 'flex', borderRadius: '50%', height: '0.75rem', width: '0.75rem', background: '#f59e0b' }}></span>
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem' }}>SAARTHI AI</h3>
                                                                <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Personalized Civic & Health Intelligence</p>
                                                            </div>
                                                        </div>

                                                        <button
                                                            onClick={generateAIInsights}
                                                            disabled={isAnalyzing}
                                                            style={{
                                                                padding: '0.625rem 1.25rem', borderRadius: '0.75rem', background: '#f8fafc',
                                                                border: '1.5px solid #e2e8f0', color: '#0f172a', fontSize: '0.875rem', fontWeight: 600,
                                                                cursor: isAnalyzing ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
                                                                transition: 'all 0.2s'
                                                            }}
                                                        >
                                                            {isAnalyzing ? 'Analyzing Data...' : 'Refresh Analysis ↻'}
                                                        </button>
                                                    </div>

                                                    {isAnalyzing ? (
                                                        <div style={{ padding: '3rem 0', textAlign: 'center' }}>
                                                            <div className="energy-glow" style={{ width: '4rem', height: '4rem', margin: '0 auto 1.5rem', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                                <Activity style={{ width: '2rem', height: '2rem', color: '#10B981', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
                                                            </div>
                                                            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem' }}>Synthesizing Your Data</h4>
                                                            <p style={{ color: '#64748b', fontSize: '0.875rem', maxWidth: '24rem', margin: '0 auto' }}>UrbanSaarthi AI is reviewing your recent complaints, health records, and ward statistics...</p>
                                                        </div>
                                                    ) : aiInsights ? (
                                                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                                                            <div style={{ padding: '1.25rem', borderRadius: '1rem', background: 'linear-gradient(to right, #f0fdf4, #fff)', borderLeft: '4px solid #10B981', borderTop: '1px solid #f1f5f9', borderRight: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9' }}>
                                                                <p style={{ fontSize: '1rem', color: '#1e293b', fontWeight: 500, lineHeight: 1.6, margin: 0 }}>
                                                                    "{aiInsights.summary}"
                                                                </p>
                                                            </div>

                                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                                                                {aiInsights.recommendations.map((rec, idx) => (
                                                                    <div key={idx} style={{ padding: '1.25rem', borderRadius: '0.75rem', background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                                                        <div style={{ width: '1.75rem', height: '1.75rem', borderRadius: '0.5rem', background: 'rgba(16,185,129,0.1)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontWeight: 800, fontSize: '0.875rem' }}>
                                                                            {idx + 1}
                                                                        </div>
                                                                        <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                                                                            {rec}
                                                                        </p>
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                                                                <CheckCircle2 style={{ width: '1rem', height: '1rem', color: '#10B981' }} />
                                                                <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Analysis complete & up to date</span>
                                                            </div>
                                                        </motion.div>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                    {activeTab === 'stats' && (
                                        <motion.div key="stats-tab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                                {/* Complaint Graph */}
                                                <div style={{ background: '#fff', borderRadius: '1.25rem', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' }}>
                                                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem' }}>Complaint Activity (Last 7 Days)</h3>
                                                    <div style={{ height: '12rem', width: '100%', position: 'relative', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 0.5rem' }}>
                                                        {[0.1, 0.4, 0.2, 0.8, 0.3, 0.6, 0.5].map((val, i) => (
                                                            <motion.div
                                                                key={i}
                                                                initial={{ height: 0 }}
                                                                animate={{ height: `${val * 100}%` }}
                                                                style={{ width: '10%', background: 'linear-gradient(to top, #10B981, #34D399)', borderRadius: '4px 4px 0 0' }}
                                                            />
                                                        ))}
                                                        <div style={{ position: 'absolute', bottom: '-1.5rem', width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '0.625rem', color: '#94a3b8' }}>
                                                            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* AQI Trend (SVG) */}
                                                <div style={{ background: '#fff', borderRadius: '1.25rem', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 4px 16px rgba(0,0,0,0.02)' }}>
                                                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>Air Quality Index (AQI) Trend</h3>
                                                    <svg viewBox="0 0 400 100" style={{ width: '100%', height: '8rem', overflow: 'visible' }}>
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
                                                    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                                                        <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>142 <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 500 }}>Moderate</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Modals for Complaints & Medical Reports */}
            <AnimatePresence>
                {selectedComplaint && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }} onClick={() => setSelectedComplaint(null)}>
                        <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} style={{ background: '#fff', borderRadius: '1.5rem', width: '100%', maxWidth: '32rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Complaint Details</h3>
                                <button onClick={() => setSelectedComplaint(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={20} /></button>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#1e293b' }}>{selectedComplaint.ticketId}</span>
                                    <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: (STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).bg, color: (STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).color, border: `1px solid ${(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).border}` }}>
                                        {(STATUS_COLORS[selectedComplaint.status] || STATUS_COLORS.submitted).label}
                                    </span>
                                </div>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.5rem' }}>{selectedComplaint.issueLabel || selectedComplaint.issueType}</h4>
                                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '1.5rem', background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>{selectedComplaint.description}</p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Ward</p>
                                        <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{selectedComplaint.ward}</p>
                                    </div>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Department</p>
                                        <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{selectedComplaint.department || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Reported On</p>
                                        <p style={{ fontWeight: 600, color: '#1e293b', margin: 0 }}>{formatTimestamp(selectedComplaint.createdAt)}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {selectedReport && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }} onClick={() => setSelectedReport(null)}>
                        <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} style={{ background: '#fff', borderRadius: '1.5rem', width: '100%', maxWidth: '36rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <Stethoscope size={24} color="#10B981" />
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>Medical Report</h3>
                                </div>
                                <button onClick={() => setSelectedReport(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={20} /></button>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                                    <div>
                                        <h4 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem' }}>{selectedReport.reportType}</h4>
                                        <p style={{ color: '#64748b', fontSize: '0.875rem', margin: 0 }}>ID: {selectedReport.reportId}</p>
                                    </div>
                                    <span style={{ padding: '0.375rem 1rem', borderRadius: '9999px', fontSize: '0.8125rem', fontWeight: 700, background: (STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).bg, color: (STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).color, border: `1px solid ${(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).border}` }}>
                                        {(STATUS_COLORS[selectedReport.status] || STATUS_COLORS.pending).label}
                                    </span>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.75rem', border: '1px solid #e2e8f0' }}>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Hospital/Clinic</p>
                                        <p style={{ fontWeight: 700, color: '#1e293b', margin: 0 }}>{selectedReport.hospital}</p>
                                    </div>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Prescribing Doctor</p>
                                        <p style={{ fontWeight: 700, color: '#1e293b', margin: 0 }}>{selectedReport.doctorName}</p>
                                    </div>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Date Issued</p>
                                        <p style={{ fontWeight: 700, color: '#1e293b', margin: 0 }}>{formatTimestamp(selectedReport.createdAt)}</p>
                                    </div>
                                    <div>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Patient Name</p>
                                        <p style={{ fontWeight: 700, color: '#1e293b', margin: 0 }}>{selectedReport.citizenName || citizen.name}</p>
                                    </div>
                                </div>

                                {selectedReport.notes && (
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Detailed Notes / Findings</p>
                                        <div style={{ padding: '1.25rem', borderRadius: '0.75rem', border: '1px solid #e2e8f0', color: '#334155', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                                            {selectedReport.notes}
                                        </div>
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button onClick={() => alert('Downloading PDF...')} style={{ flex: 1, padding: '0.875rem', background: '#10B981', color: '#fff', borderRadius: '0.75rem', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                        <FileText size={18} /> Download Full Report (PDF)
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageTransition>
    );
}

const miniInputStyle = {
    padding: '0.4rem 0.75rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.8125rem', outline: 'none'
};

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
