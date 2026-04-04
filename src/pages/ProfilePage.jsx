import { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { ref, onValue, set, get } from 'firebase/database';
import { getStateInfo } from '../utils/stateData';

// Sub-components
import ProfileHero from '../components/Profile/ProfileHero';
import ProfileLogin from '../components/Profile/ProfileLogin';
import ProfileDashboard from '../components/Profile/ProfileDashboard';
import ServiceHub from '../components/Profile/ServiceHub';
import ProfileTabs from '../components/Profile/ProfileTabs';
import ProfileModals from '../components/Profile/ProfileModals';

export default function ProfilePage() {
    const location = useLocation();
    const isRegisterMode = new URLSearchParams(location.search).get('mode') === 'register';

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [citizen, setCitizen] = useState({});
    const [loginForm, setLoginForm] = useState({ 
        name: '', phone: '', email: '', age: '', bloodGroup: '', address: '', aadhaar: '',
        state: '', district: '', city: '', pincode: ''
    });
    const [loginError, setLoginError] = useState('');
    const [activeTab, setActiveTab] = useState('complaints');
    const [complaints, setComplaints] = useState([]);
    const [medicalReports, setMedicalReports] = useState([]);
    const [aiInsights, setAiInsights] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [selectedReport, setSelectedReport] = useState(null);

    // Check for existing session
    useEffect(() => {
        const saved = sessionStorage.getItem('urbansaarthi_citizen');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                setCitizen(data);
                setIsLoggedIn(true);
            } catch { /* ignore */ }
        }
    }, []);

    // Load data from Firebase when logged in
    useEffect(() => {
        if (!isLoggedIn || !citizen?.phone) return;

        const cleanPhone = citizen.phone.replace(/\D/g, '');

        // Listen to complaints
        const complaintsRef = ref(db, 'complaints');
        const unsubComplaints = onValue(complaintsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) { setComplaints([]); return; }
            const list = Object.values(data)
                .filter(c => String(c.citizenPhone).replace(/\D/g, '') === cleanPhone)
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            setComplaints(list);
        });

        // Listen to medical reports
        const reportsRef = ref(db, 'medicalReports');
        const unsubReports = onValue(reportsRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) { setMedicalReports([]); return; }
            const list = Object.values(data)
                .filter(r => String(r.citizenPhone).replace(/\D/g, '') === cleanPhone)
                .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
            setMedicalReports(list);
        });

        return () => {
            unsubComplaints();
            unsubReports();
        };
    }, [isLoggedIn, citizen.phone]);

    const seedSampleData = async (phone, name) => {
        try {
            const cleanPhone = phone.replace(/\D/g, '');
            const reportsSnap = await get(ref(db, 'medicalReports'));
            const existing = reportsSnap.val();
            const hasReports = existing && Object.values(existing).some(r => String(r.citizenPhone).replace(/\D/g, '') === cleanPhone);

            if (!hasReports) {
                const sampleReports = [
                    {
                        reportId: `MR-${Date.now().toString(36).toUpperCase()}-A1`,
                        citizenPhone: phone,
                        citizenName: name,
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
                        citizenName: name,
                        hospital: 'AIIMS Delhi',
                        reportType: 'Chest X-Ray',
                        doctorName: 'Dr. Rajesh Kumar',
                        status: 'pending',
                        notes: 'Awaiting radiologist review. Expected by next week.',
                        createdAt: Date.now() - 86400000,
                    }
                ];
                for (const report of sampleReports) {
                    await set(ref(db, `medicalReports/${report.reportId}`), report);
                }
            }
        } catch (err) {
            console.error('Seeding error:', err);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        const isRegistering = e.isRegisterIntent;
        const { name, phone, email, age, bloodGroup, address, aadhaar } = loginForm;
        
        if (!phone) {
            setLoginError('Phone number is required.');
            return;
        }

        if (isRegistering && !name) {
            setLoginError('Full name is required for registration.');
            return;
        }

        const cleanPhone = phone.replace(/\D/g, '');
        let citizenData;

        try {
            const snapshot = await get(ref(db, `citizens/${cleanPhone}`));
            
            if (snapshot.exists()) {
                if (isRegistering) {
                    setLoginError('An account with this phone number already exists. Please Sign In.');
                    return;
                }
                citizenData = snapshot.val();
                citizenData.lastLogin = Date.now();
                await set(ref(db, `citizens/${cleanPhone}`), citizenData);
            } else {
                if (!isRegistering) {
                    setLoginError('No account found with this phone number. Please Register.');
                    return;
                }
                if (!age || !bloodGroup) {
                    setLoginError('Age and Blood Group are required for new registration.');
                    return;
                }

                const stInfo = getStateInfo(loginForm.state);
                citizenData = {
                    name,
                    phone,
                    email: email || 'Not provided',
                    age: parseInt(age) || 0,
                    bloodGroup,
                    address: address || 'Not provided',
                    aadhaar: aadhaar || 'Not provided',
                    ward: loginForm.district ? `${loginForm.district}, ${loginForm.state}` : 'Ward 42, North Delhi',
                    state: loginForm.state || 'Delhi',
                    district: loginForm.district || 'North Delhi',
                    city: loginForm.city || 'New Delhi',
                    pincode: loginForm.pincode || '110001',
                    registeredLat: stInfo?.lat || 28.7041,
                    registeredLng: stInfo?.lng || 77.1025,
                    points: 10,
                    lastLogin: Date.now(),
                };

                await set(ref(db, `citizens/${cleanPhone}`), citizenData);
                await seedSampleData(phone, name);
            }

            sessionStorage.setItem('urbansaarthi_citizen', JSON.stringify(citizenData));
            setCitizen(citizenData);
            setIsLoggedIn(true);
            setLoginError('');
            window.dispatchEvent(new Event('auth-change'));
        } catch (err) {
            console.error('Login error:', err);
            setLoginError('Failed to connect to secure server. Try again.');
        }
    };

    const loginWithDemo = () => {
        const demoData = {
            name: 'Rahul Sharma',
            phone: '9876543210',
            email: 'rahul.sharma@urbansaarthi.gov.in',
            age: 28,
            bloodGroup: 'O+',
            address: 'Sector 15, Rohini, Delhi',
            aadhaar: 'XXXX XXXX 1234',
            ward: 'Ward 42, North Delhi',
            state: 'Delhi',
            district: 'North Delhi',
            city: 'New Delhi',
            pincode: '110085',
            registeredLat: 28.7041,
            registeredLng: 77.1025,
            points: 450,
            lastLogin: Date.now(),
        };
        sessionStorage.setItem('urbansaarthi_citizen', JSON.stringify(demoData));
        setCitizen(demoData);
        setIsLoggedIn(true);
        seedSampleData('9876543210', 'Rahul Sharma');
        window.dispatchEvent(new Event('auth-change'));
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        sessionStorage.removeItem('urbansaarthi_citizen');
        setCitizen({});
        setComplaints([]);
        setMedicalReports([]);
        window.dispatchEvent(new Event('auth-change'));
    };

    const generateAIInsights = useCallback(() => {
        if (!isLoggedIn) return;
        setIsAnalyzing(true);
        setTimeout(() => {
            const hasComplaints = complaints.length > 0;
            const hasReports = medicalReports.length > 0;

            let insightData = {
                summary: 'Welcome to your AI-powered civic dashboard.',
                recommendations: [
                    "Explore the live map to track essential services.",
                    "Active citizen participation improves ward transparency.",
                    "Link your health ID to see government hospital records here."
                ]
            };

            if (hasComplaints && hasReports) {
                insightData.summary = `Analysis of your ${complaints.length} reports and ${medicalReports.length} medical records is complete.`;
                insightData.recommendations = [
                    "You have pending medical reports. UrbanSaarthi AI will notify you once verified.",
                    "Your civic activity score is in the top 10% of your ward.",
                    "Regular checkups detected. Keep maintaining your digital health locker."
                ];
            } else if (hasComplaints) {
                insightData.summary = `You've filed ${complaints.length} complaints. Our AI tracks their resolution pattern.`;
                insightData.recommendations = [
                    "Resolution times in your ward are currently 15% faster than last month.",
                    "Continue reporting issues; it builds your 'Verified Citizen' trust score.",
                    "Try the Healthcare AI symptom checker for quick wellness advice."
                ];
            }

            setAiInsights(insightData);
            setIsAnalyzing(false);
        }, 1500);
    }, [isLoggedIn, complaints.length, medicalReports.length]);

    // Refresh insights when data changes
    useEffect(() => {
        if (isLoggedIn) generateAIInsights();
    }, [isLoggedIn, complaints.length, medicalReports.length, generateAIInsights]);

    return (
        <PageTransition>
            <ProfileHero isLoggedIn={isLoggedIn} citizen={citizen} />

            <section className="pb-20 pt-2">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatePresence mode="wait">
                        {!isLoggedIn ? (
                            <ProfileLogin 
                                loginForm={loginForm}
                                setLoginForm={setLoginForm}
                                handleLogin={handleLogin}
                                loginWithDemo={loginWithDemo}
                                loginError={loginError}
                                initialRegister={isRegisterMode}
                            />
                        ) : (
                            <div key="dashboard-main">
                                <ProfileDashboard 
                                    citizen={citizen} 
                                    handleLogout={handleLogout} 
                                />
                                
                                <ServiceHub />

                                <ProfileTabs 
                                    activeTab={activeTab}
                                    setActiveTab={setActiveTab}
                                    complaints={complaints}
                                    medicalReports={medicalReports}
                                    aiInsights={aiInsights}
                                    isAnalyzing={isAnalyzing}
                                    generateAIInsights={generateAIInsights}
                                    setSelectedComplaint={setSelectedComplaint}
                                    setSelectedReport={setSelectedReport}
                                    handleLogout={handleLogout}
                                />
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            <ProfileModals 
                selectedComplaint={selectedComplaint}
                setSelectedComplaint={setSelectedComplaint}
                selectedReport={selectedReport}
                setSelectedReport={setSelectedReport}
                citizenName={citizen.name}
            />
        </PageTransition>
    );
}
