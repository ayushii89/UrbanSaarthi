import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Menu, X, AlertTriangle, LogOut } from 'lucide-react';
import LiveClock from './LiveClock';
import { useLang } from '../context/LangContext';

function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function getAvatarColor(name) {
    if (!name) return '#10b981';
    const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
}

export default function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [citizenName, setCitizenName] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const { t } = useLang();

    const handleNavLogout = () => {
        sessionStorage.removeItem('urbansaarthi_citizen');
        setIsLoggedIn(false);
        setCitizenName('');
        window.dispatchEvent(new Event('auth-change'));
        window.location.href = '/profile';
    };

    const checkAuth = () => {
        const data = sessionStorage.getItem('urbansaarthi_citizen');
        if (data) {
            setIsLoggedIn(true);
            try { setCitizenName(JSON.parse(data).name || ''); } catch { setCitizenName(''); }
        } else {
            setIsLoggedIn(false);
            setCitizenName('');
        }
    };

    useEffect(() => {
        checkAuth();
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        window.addEventListener('storage', checkAuth);
        window.addEventListener('auth-change', checkAuth);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('storage', checkAuth);
            window.removeEventListener('auth-change', checkAuth);
        };
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        checkAuth();
    }, [location]);

    // Public links (always visible)
    const publicLinks = [
        { label: t('home'), to: '/' },
    ];

    // Private links (visible after login)
    const privateLinks = [
        { label: t('garbageTracking'), to: '/live-map' },
        { label: t('healthcare'), to: '/portal/healthcare' },
        { label: t('complaints'), to: '/complaints' },
        { label: t('broadcast'), to: '/portal/broadcast' },
        { label: 'Community', to: '/community' },
        { label: t('dashboard'), to: '/profile' },
    ];

    const visibleLinks = isLoggedIn
        ? [...publicLinks, ...privateLinks]
        : publicLinks;

    const navBg = scrolled
        ? 'bg-slate-900/95 shadow-2xl shadow-black/10 py-2'
        : 'bg-slate-900/80 py-3';

    const initials = getInitials(citizenName);
    const avatarColor = getAvatarColor(citizenName);

    return (
        <nav className={`${navBg} backdrop-blur-xl border-b border-white/5 transition-all duration-300`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-12">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 no-underline group shrink-0">
                        <div className="relative">
                            <img
                                src="/logo.png"
                                alt="UrbanSaarthi"
                                className="w-8 h-8 object-contain group-hover:scale-110 transition-transform"
                            />
                            {isLoggedIn && (
                                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full" />
                            )}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-black tracking-tight text-white leading-none">
                                UrbanSaarthi
                            </span>
                            <LiveClock className="!text-[9px] !text-slate-500 font-semibold" />
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        {visibleLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) => {
                                    const base = 'px-3.5 py-2 text-[13px] font-semibold rounded-lg no-underline transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap';
                                    return isActive
                                        ? `${base} text-emerald-400 bg-emerald-500/10`
                                        : `${base} text-slate-400 hover:text-white hover:bg-white/5`;
                                }}
                            >
                                <span>{link.label}</span>
                                {link.to === '/portal/broadcast' && isLoggedIn && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                )}
                            </NavLink>
                        ))}
                    </div>

                    {/* CTA / Profile Section */}
                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        {!isLoggedIn ? (
                            <>
                                <Link to="/profile" className="text-slate-400 font-semibold text-sm hover:text-white transition-colors no-underline">
                                    {t('login')}
                                </Link>
                                <Link
                                    to="/profile?mode=register"
                                    className="px-5 py-2 text-sm font-bold text-white bg-emerald-500 rounded-lg no-underline shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 hover:shadow-emerald-500/30 active:scale-95 transition-all"
                                >
                                    {t('signIn')}
                                </Link>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                {/* Extruded Profile Box */}
                                <div className="flex items-center gap-1 bg-slate-800/80 backdrop-blur-md border border-slate-700/50 p-1 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_25px_-5px_rgba(0,0,0,0.4)] hover:-translate-y-0.5 transition-all duration-300">
                                    {/* Profile Avatar Badge */}
                                    <Link
                                        to="/profile"
                                        className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl no-underline hover:bg-white/5 transition-all group"
                                    >
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-black shadow-md border border-white/10"
                                            style={{ background: avatarColor }}
                                        >
                                            {initials}
                                        </div>
                                        <span className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors max-w-[100px] truncate">
                                            {citizenName || 'Profile'}
                                        </span>
                                    </Link>

                                    {/* Vertical divider */}
                                    <div className="w-[1px] h-6 bg-slate-700/50 mx-1"></div>

                                    {/* Logout Button */}
                                    <button
                                        onClick={handleNavLogout}
                                        title="Logout"
                                        className="w-8 h-8 rounded-xl bg-slate-700/30 hover:bg-red-500/20 border border-white/5 hover:border-red-500/30 text-slate-400 hover:text-red-400 cursor-pointer flex items-center justify-center transition-all active:scale-90 mr-1"
                                    >
                                        <LogOut className="w-3.5 h-3.5" strokeWidth={2.5} />
                                    </button>
                                </div>

                                {/* SOS Button */}
                                <Link
                                    to="/emergency"
                                    className="px-3 py-2 text-xs font-bold text-white bg-red-500 rounded-lg no-underline shadow-lg shadow-red-500/25 flex items-center gap-1.5 hover:bg-red-600 active:scale-95 transition-all"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2.5} />
                                    SOS
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <div className="lg:hidden flex items-center gap-2">
                        {/* Mobile profile avatar */}
                        {isLoggedIn && (
                            <Link to="/profile" className="no-underline">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-black shadow-md"
                                    style={{ background: avatarColor }}
                                >
                                    {initials}
                                </div>
                            </Link>
                        )}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="p-2 text-white bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <div className="lg:hidden border-t border-white/5 bg-slate-900/98 backdrop-blur-2xl py-3 px-4 sm:px-6">
                        <div className="flex flex-col gap-1">
                            {/* Mobile profile header */}
                            {isLoggedIn && citizenName && (
                                <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-white/5 rounded-xl">
                                    <div
                                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-black shadow-md"
                                        style={{ background: avatarColor }}
                                    >
                                        {initials}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white m-0">{citizenName}</p>
                                        <p className="text-[10px] font-semibold text-emerald-400 m-0 uppercase tracking-wider">Active Citizen</p>
                                    </div>
                                </div>
                            )}

                            {visibleLinks.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.to === '/'}
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) => {
                                        const base = 'flex items-center justify-between px-4 py-3 text-sm font-semibold rounded-lg no-underline transition-all';
                                        return isActive
                                            ? `${base} text-emerald-400 bg-emerald-500/10`
                                            : `${base} text-slate-400 hover:text-white hover:bg-white/5`;
                                    }}
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                            
                            <div className="border-t border-white/5 mt-2 pt-3">
                                {!isLoggedIn ? (
                                    <Link
                                        to="/profile"
                                        onClick={() => setMobileOpen(false)}
                                        className="block w-full py-3 text-center text-white bg-emerald-500 font-bold rounded-lg no-underline shadow-lg"
                                    >
                                        {t('signInRegister')}
                                    </Link>
                                ) : (
                                    <Link
                                        to="/emergency"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center justify-center gap-2 w-full py-3 bg-red-500 text-white font-bold rounded-lg no-underline shadow-lg"
                                    >
                                        <AlertTriangle className="w-4 h-4" strokeWidth={2.5} />
                                        {t('emergencySos')}
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </nav>
    );
}
