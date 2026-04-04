import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

const platformLinks = [
    { label: 'Garbage Tracking', to: '/live-map' },
    { label: 'Healthcare AI+', to: '/portal/healthcare' },
    { label: 'AI Complaints', to: '/complaints' },
    { label: 'City Broadcasts', to: '/portal/broadcast' },
    { label: 'Emergency SOS', to: '/emergency' },
];

const quickLinks = [
    { label: 'Citizen Portal', to: '/profile' },
    { label: 'Driver Login', to: '/driver-portal/driver.html', external: true },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Use', to: '#' },
];

const emergencyNumbers = [
    { label: 'Central Helpline', number: '112' },
    { label: 'Women Care', number: '181' },
    { label: 'Ambulance', number: '108' },
    { label: 'Child Protection', number: '1098' },
    { label: 'Anti-Corruption', number: '1031' },
];

export default function Footer() {
    const footerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"]
    });

    const blobScale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
    const blobOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

    return (
        <footer ref={footerRef} className="relative overflow-hidden pt-20 pb-8 bg-slate-950">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 pointer-events-none">
                <img
                    src="/footer_city_bg.png"
                    alt="City skyline"
                    className="w-full h-full object-cover object-bottom opacity-40 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-slate-950/95 to-slate-950/80" />
            </div>

            {/* Animated Glow Component */}
            <motion.div 
                style={{ scale: blobScale, opacity: blobOpacity }}
                className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 w-[150%] h-[85%] rounded-t-[100%] bg-radial-gradient from-emerald-500/15 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" 
            />

            {/* Top Border Glow */}
            <div className="absolute top-0 left-[10%] right-[10%] h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent shadow-[0_0_15px_rgba(16,185,129,0.3)]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Main Content Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16"
                >
                    {/* Brand Column */}
                    <div className="lg:col-span-1.5">
                        <Link to="/" className="flex items-center gap-3 no-underline mb-6 group">
                            <img src="/logo.png" alt="UrbanSaarthi" className="w-10 h-10 object-contain group-hover:rotate-12 transition-transform" />
                            <span className="text-2xl font-black text-white tracking-tighter">UrbanSaarthi</span>
                        </Link>
                        <p className="text-sm text-slate-400 font-medium leading-relaxed mb-8 max-w-xs">
                            Secure, AI-powered civic intelligence for modern cities. We bridge the gap between people and governance through real-time data and intelligent response.
                        </p>
                        
                        <div className="flex gap-3 mb-8">
                            {['tw', 'in', 'yt'].map((platform, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all no-underline text-xs font-black uppercase tracking-tighter">
                                    {platform}
                                </a>
                            ))}
                        </div>

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Government Verified Portal
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-6">Explore Platform</h4>
                        <ul className="m-0 p-0 list-none space-y-3.5">
                            {platformLinks.map(link => (
                                <li key={link.label}>
                                    <Link to={link.to} className="text-sm font-bold text-slate-400 hover:text-emerald-400 no-underline transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Resources */}
                    <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-6">Resources</h4>
                        <ul className="m-0 p-0 list-none space-y-3.5">
                            {quickLinks.map(link => (
                                <li key={link.label}>
                                    {link.external ? (
                                        <a href={link.to} className="text-sm font-bold text-slate-400 hover:text-emerald-400 no-underline transition-colors flex items-center gap-1.5">
                                            {link.label}
                                            <ExternalLink size={10} className="mt-0.5 opacity-50" />
                                        </a>
                                    ) : (
                                        <Link to={link.to} className="text-sm font-bold text-slate-400 hover:text-emerald-400 no-underline transition-colors">
                                            {link.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Emergency Contacts */}
                    <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                            🚨 Hotlines
                        </h4>
                        <ul className="m-0 p-0 list-none space-y-3.5">
                            {emergencyNumbers.map(e => (
                                <li key={e.number}>
                                    <a href={`tel:${e.number}`} className="flex items-center justify-between group no-underline">
                                        <span className="text-sm font-bold text-slate-400 group-hover:text-red-400 transition-colors">{e.label}</span>
                                        <span className="text-[10px] font-black bg-red-500/10 text-red-500 px-2 py-1 rounded-md ring-1 ring-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all ring-offset-2 ring-offset-slate-900 group-hover:scale-105">{e.number}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-6">Contact Tech Saarthi</h4>
                        <ul className="m-0 p-0 list-none space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-[13px] font-bold text-slate-400 leading-tight">1800-112-4567<br/><span className="text-[10px] font-medium opacity-50 tracking-wider">CIVIC HELPLINE</span></span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-[13px] font-bold text-slate-400 truncate">support@urbansaarthi.gov.in</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span className="text-[13px] font-bold text-slate-400 leading-relaxed">Tech Saarthi Operations<br/>Smart City Innovation Hub</span>
                            </li>
                        </ul>
                    </div>
                </motion.div>

                {/* News Ticker Ticker */}
                <div className="relative overflow-hidden mb-12 py-3 px-6 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md">
                    <div className="absolute left-0 top-0 w-24 h-full bg-linear-to-r from-slate-950 to-transparent z-10" />
                    <div className="absolute right-0 top-0 w-24 h-full bg-linear-to-l from-slate-950 to-transparent z-10" />
                    <p className="animate-ticker text-[10px] font-black text-emerald-500/80 uppercase tracking-[0.3em] whitespace-nowrap m-0">
                        UrbanSaarthi ✦ AI-Powered Civic Platform ✦ Smart Waste Management ✦ AI Route Optimization ✦ Machine Learning Analytics ✦ Real-Time GPS ✦ AI Emergency Response ✦ Firebase Powered ✦ Intelligent City Solutions ✦ AI-Driven Clean Cities ✦ OSRM Routing ✦ Tech Saarthi ✦ UrbanSaarthi ✦ AI-Powered Civic Platform
                    </p>
                </div>

                {/* Footer Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
                    <p className="text-[11px] font-bold text-slate-500 tracking-wider">
                        © {new Date().getFullYear()} Tech Saarthi. All government protocols observed.
                    </p>
                    <div className="flex items-center gap-8">
                        <Link to="#" className="text-[11px] font-black text-slate-500 hover:text-emerald-400 no-underline transition-colors tracking-widest uppercase">Privacy</Link>
                        <Link to="#" className="text-[11px] font-black text-slate-500 hover:text-emerald-400 no-underline transition-colors tracking-widest uppercase">Terms</Link>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Developed by</span>
                            <span className="text-[11px] font-black text-rose-500 tracking-tighter">TECH SAARTHI</span>
                        </div>
                    </div>
                </div>
            </div>

            
        </footer>
    );
}
