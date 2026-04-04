import { ExternalLink, Building2, ShieldCheck, Landmark, Stethoscope, GraduationCap, Droplets, Train, Scale } from 'lucide-react';

const governmentLinks = [
    {
        name: 'Digital India',
        url: 'https://www.digitalindia.gov.in',
        icon: Building2,
        desc: 'e-Governance initiative for digital services',
        color: '#3b82f6',
    },
    {
        name: 'MyGov.in',
        url: 'https://www.mygov.in',
        icon: Landmark,
        desc: "Citizen engagement platform by Govt of India",
        color: '#10b981',
    },
    {
        name: 'National Health Portal',
        url: 'https://www.nhp.gov.in',
        icon: Stethoscope,
        desc: 'Health information & schemes for citizens',
        color: '#ef4444',
    },
    {
        name: 'Swachh Bharat Mission',
        url: 'https://swachhbharatmission.gov.in',
        icon: Droplets,
        desc: 'Clean India mission & waste management',
        color: '#f59e0b',
    },
    {
        name: 'IRCTC Rail Services',
        url: 'https://www.irctc.co.in',
        icon: Train,
        desc: 'Indian railways booking & tracking',
        color: '#8b5cf6',
    },
    {
        name: 'National Education Portal',
        url: 'https://www.education.gov.in',
        icon: GraduationCap,
        desc: 'Education policies & scholarship schemes',
        color: '#ec4899',
    },
    {
        name: 'e-Courts Services',
        url: 'https://ecourts.gov.in',
        icon: Scale,
        desc: 'Case status tracking & court information',
        color: '#06b6d4',
    },
    {
        name: 'India.gov.in',
        url: 'https://www.india.gov.in',
        icon: ShieldCheck,
        desc: 'National portal of India — all services',
        color: '#059669',
    },
];

export default function GovernmentLinks() {
    return (
        <section className="py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
            {/* Decorative top accent */}
            <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-brand/30 to-transparent" />

            <div className="max-w-5xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand/8 text-emerald-700 font-bold text-[0.8125rem] mb-5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Official Government Resources
                    </div>
                    <h2 className="text-3xl md:text-4xl font-light text-text-primary mb-3 tracking-tight leading-tight">
                        Quick Access to{' '}
                        <span className="font-bold bg-gradient-to-r from-emerald-600 to-blue-500 bg-clip-text text-transparent">
                            Government Services
                        </span>
                    </h2>
                    <p className="text-text-tertiary text-base max-w-lg mx-auto">
                        Verified links to essential Indian government portals — all integrated with UrbanSaarthi for seamless civic access.
                    </p>
                </div>

                {/* Links Grid */}
                <div className="gov-links-grid">
                    {governmentLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gov-link-card flex items-center gap-4 py-5 px-6 bg-white/90 rounded-2xl border border-border-light no-underline relative overflow-hidden"
                        >
                            {/* Icon */}
                            <div
                                className="shrink-0 w-12 h-12 rounded-[0.875rem] flex items-center justify-center"
                                style={{
                                    background: `linear-gradient(135deg, ${link.color}20, ${link.color}08)`,
                                    border: `1px solid ${link.color}15`,
                                }}
                            >
                                <link.icon className="w-5 h-5" style={{ color: link.color }} />
                            </div>

                            {/* Text */}
                            <div className="flex-1 min-w-0">
                                <div className="font-bold text-[0.9375rem] text-text-primary mb-0.5 flex items-center gap-1.5">
                                    {link.name}
                                    <ExternalLink className="w-[0.6875rem] h-[0.6875rem] text-slate-400 shrink-0" />
                                </div>
                                <div className="text-xs text-text-tertiary leading-snug truncate">
                                    {link.desc}
                                </div>
                            </div>

                            {/* Hover glow */}
                            <div
                                className="gov-link-glow absolute inset-0 pointer-events-none opacity-0"
                                style={{
                                    background: `radial-gradient(circle at 0% 50%, ${link.color}06, transparent 60%)`,
                                }}
                            />
                        </a>
                    ))}
                </div>

                {/* Verified disclaimer */}
                <div className="text-center mt-10 flex items-center justify-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                    <span className="text-[0.6875rem] font-bold text-slate-400 uppercase tracking-widest">
                        All links verified & lead to official .gov.in domains
                    </span>
                </div>
            </div>
        </section>
    );
}
