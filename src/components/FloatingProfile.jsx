import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function FloatingProfile() {
    const [citizen, setCitizen] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { isDark } = useTheme();

    const checkAuth = () => {
        const data = sessionStorage.getItem('urbansaarthi_citizen');
        if (data) {
            try {
                setCitizen(JSON.parse(data));
            } catch {
                setCitizen(null);
            }
        } else {
            setCitizen(null);
        }
    };

    useEffect(() => {
        checkAuth();
        const handleAuthChange = () => checkAuth();
        window.addEventListener('auth-change', handleAuthChange);
        return () => window.removeEventListener('auth-change', handleAuthChange);
    }, [location.pathname]);

    const pillBg = isDark
        ? 'bg-slate-800/90 border-white/10'
        : 'bg-white/80 border-white/20';

    const nameBg = isDark ? 'text-slate-100' : 'text-slate-800';

    return (
        <AnimatePresence>
            {citizen && (
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.9 }}
                    onClick={() => navigate('/profile')}
                    className={`fixed top-28 right-6 md:top-28 md:right-6 max-sm:top-auto max-sm:bottom-28 max-sm:left-6 z-40 flex items-center gap-3 backdrop-blur-xl shadow-2xl rounded-full pl-2 pr-5 py-2 border cursor-pointer hover:scale-105 transition-all group ${pillBg}`}
                    style={{ isolation: 'isolate', boxShadow: isDark ? '0 20px 40px -10px rgba(0,0,0,0.4)' : '0 20px 40px -10px rgba(0,0,0,0.1)' }}
                >
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-lg shadow-inner group-hover:bg-emerald-500 group-hover:text-white transition-colors relative overflow-hidden">
                        {citizen.name ? citizen.name.charAt(0).toUpperCase() : <User size={20} />}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold tracking-wider text-slate-400 uppercase leading-none mb-1">Active Citizen</span>
                        <span className={`text-sm font-semibold leading-none truncate max-w-[120px] ${nameBg}`}>
                            {citizen.name || 'User'}
                        </span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full 
                        before:absolute before:inset-0 before:bg-emerald-500 before:rounded-full before:animate-ping" />
                </motion.div>
            )}
        </AnimatePresence>
    );
}

