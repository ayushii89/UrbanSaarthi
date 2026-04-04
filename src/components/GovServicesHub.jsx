import { motion } from 'framer-motion';
import {
    FileText, GraduationCap, HeartPulse, Briefcase, Home,
    Users, Wheat, Building2, Landmark, Train, ShieldAlert,
    MessageSquareWarning, ExternalLink, ChevronRight
} from 'lucide-react';

const serviceCategories = [
    {
        icon: FileText,
        title: 'Identity & Documents',
        desc: 'Apply for Aadhaar, Passport, Voter ID, PAN and other official documents.',
        color: '#3b82f6',
        bg: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)',
        links: [
            { label: 'Aadhaar Services', url: 'https://uidai.gov.in' },
            { label: 'Passport Seva', url: 'https://passportindia.gov.in' },
            { label: 'PAN Card', url: 'https://www.onlineservices.nsdl.com' },
            { label: 'DigiLocker', url: 'https://digilocker.gov.in' },
        ],
    },
    {
        icon: GraduationCap,
        title: 'Education & Scholarships',
        desc: 'Scholarships, education loans, and skill programs for students.',
        color: '#8b5cf6',
        bg: 'linear-gradient(135deg, #ede9fe 0%, #f5f3ff 100%)',
        links: [
            { label: 'National Scholarship Portal', url: 'https://scholarships.gov.in' },
            { label: 'Skill India', url: 'https://skillindia.gov.in' },
            { label: 'National Career Service', url: 'https://ncs.gov.in' },
        ],
    },
    {
        icon: HeartPulse,
        title: 'Healthcare Services',
        desc: 'Ayushman Bharat, health insurance, and wellness programs.',
        color: '#ef4444',
        bg: 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 100%)',
        links: [
            { label: 'Ayushman Bharat', url: 'https://pmjay.gov.in' },
            { label: 'ABHA Health ID', url: 'https://abha.abdm.gov.in' },
            { label: 'eSanjeevani', url: 'https://esanjeevani.in' },
        ],
    },
    {
        icon: Briefcase,
        title: 'Employment & Skills',
        desc: 'Job portals, skill development, and employment assistance.',
        color: '#0ea5e9',
        bg: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)',
        links: [
            { label: 'Apprenticeship India', url: 'https://apprenticeshipindia.gov.in' },
            { label: 'National Career Service', url: 'https://ncs.gov.in' },
        ],
    },
    {
        icon: Home,
        title: 'Housing Schemes',
        desc: 'PM Awas Yojana, affordable housing and property services.',
        color: '#f59e0b',
        bg: 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)',
        links: [
            { label: 'PM Awas Yojana', url: 'https://pmaymis.gov.in' },
        ],
    },
    {
        icon: Users,
        title: 'Social Welfare',
        desc: 'Pension schemes, disability benefits, and welfare programs.',
        color: '#10b981',
        bg: 'linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%)',
        links: [
            { label: 'National Social Assistance', url: 'https://nsap.nic.in' },
            { label: 'Atal Pension Yojana', url: 'https://npscra.nsdl.co.in' },
        ],
    },
    {
        icon: Wheat,
        title: 'Agriculture',
        desc: 'Crop insurance, subsidies, soil health and market connectivity.',
        color: '#65a30d',
        bg: 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)',
        links: [
            { label: 'PM-Kisan', url: 'https://pmkisan.gov.in' },
            { label: 'Crop Insurance', url: 'https://pmfby.gov.in' },
            { label: 'eNAM Market', url: 'https://enam.gov.in' },
        ],
    },
    {
        icon: Building2,
        title: 'Business & Startup',
        desc: 'Register your startup, MSME, or enterprise easily.',
        color: '#ec4899',
        bg: 'linear-gradient(135deg, #fce7f3 0%, #fdf2f8 100%)',
        links: [
            { label: 'Startup India', url: 'https://startupindia.gov.in' },
            { label: 'Udyam MSME', url: 'https://udyamregistration.gov.in' },
            { label: 'GeM Portal', url: 'https://gem.gov.in' },
        ],
    },
    {
        icon: Landmark,
        title: 'Taxes & Finance',
        desc: 'File income tax returns, pay GST, and manage finances.',
        color: '#6366f1',
        bg: 'linear-gradient(135deg, #e0e7ff 0%, #eef2ff 100%)',
        links: [
            { label: 'Income Tax Portal', url: 'https://incometax.gov.in' },
            { label: 'GST Portal', url: 'https://gst.gov.in' },
        ],
    },
    {
        icon: Train,
        title: 'Transport',
        desc: 'Vehicle registration, driving licences, and FASTag.',
        color: '#14b8a6',
        bg: 'linear-gradient(135deg, #ccfbf1 0%, #f0fdfa 100%)',
        links: [
            { label: 'Parivahan', url: 'https://parivahan.gov.in' },
            { label: 'FASTag', url: 'https://fastag.ihmcl.com' },
        ],
    },
    {
        icon: ShieldAlert,
        title: 'Public Safety',
        desc: 'Report cybercrime, fraud, and online offences.',
        color: '#dc2626',
        bg: 'linear-gradient(135deg, #fecaca 0%, #fef2f2 100%)',
        links: [
            { label: 'Cybercrime Portal', url: 'https://cybercrime.gov.in' },
        ],
    },
    {
        icon: MessageSquareWarning,
        title: 'Grievance Portal',
        desc: 'Lodge and track public grievances with govt departments.',
        color: '#d97706',
        bg: 'linear-gradient(135deg, #fed7aa 0%, #fff7ed 100%)',
        links: [
            { label: 'CPGRAMS', url: 'https://pgportal.gov.in' },
        ],
    },
];

export default function GovServicesHub() {
    return (
        <section className="gov-services-section">
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <div className="gov-services-badge">
                        <Landmark style={{ width: '0.875rem', height: '0.875rem' }} />
                        Central Government Services
                    </div>
                    <h2 className="gov-services-heading">
                        Access Essential{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Government Services
                        </span>
                    </h2>
                    <p className="gov-services-subtitle">
                        Direct links to verified government portals — access schemes, documents, and services designed for every citizen of India.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="gov-services-grid">
                    {serviceCategories.map((cat, i) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className="gov-service-card"
                            style={{ '--card-color': cat.color }}
                        >
                            {/* Card Header */}
                            <div className="gov-service-card-header">
                                <div className="gov-service-icon" style={{
                                    background: cat.bg,
                                    border: `1px solid ${cat.color}20`,
                                }}>
                                    <cat.icon style={{ width: '1.375rem', height: '1.375rem', color: cat.color }} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h3 className="gov-service-title">{cat.title}</h3>
                                    <p className="gov-service-desc">{cat.desc}</p>
                                </div>
                            </div>

                            {/* Links */}
                            <div className="gov-service-links">
                                {cat.links.map(link => (
                                    <a
                                        key={link.label}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gov-service-link"
                                    >
                                        <span>{link.label}</span>
                                        <ExternalLink style={{ width: '0.6875rem', height: '0.6875rem', opacity: 0.5, flexShrink: 0 }} />
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
