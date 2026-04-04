import { Phone, Mail, Shield, Globe, Sun, Moon, Languages } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';

export default function TopInfoBar() {
    const { isDark, toggleTheme } = useTheme();
    const { lang, toggleLang, t } = useLang();

    return (
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-white/5 py-2">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                {/* Left — Contact info */}
                <div className="flex items-center gap-3 sm:gap-5">
                    <a href="tel:1800XXXXXXX" className="flex items-center gap-1.5 text-[11px] text-slate-300 hover:text-emerald-400 transition-colors no-underline font-semibold">
                        <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="hidden sm:inline">{t('tollFree')}</span>
                        <span className="sm:hidden">{t('tollFreeShort')}</span>
                    </a>
                    <span className="text-white/10 hidden sm:inline">|</span>
                    <a href="mailto:support@urbansaarthi.gov.in" className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-emerald-400 transition-colors no-underline font-medium">
                        <Mail className="w-3 h-3 text-emerald-400 shrink-0" />
                        {t('email')}
                    </a>
                </div>

                {/* Right — Theme toggle, Language switch, Trust badges */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* Hindi / English Language Switcher */}
                    <button
                        onClick={toggleLang}
                        title={lang === 'en' ? 'हिंदी में बदलें' : 'Switch to English'}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase transition-all duration-200 border cursor-pointer"
                        style={{
                            background: 'rgba(59,130,246,0.12)',
                            borderColor: 'rgba(59,130,246,0.25)',
                            color: '#60a5fa',
                        }}
                    >
                        <Languages className="w-3 h-3" />
                        <span>{lang === 'en' ? 'हिंदी' : 'ENG'}</span>
                    </button>

                    <span className="text-white/10 hidden sm:inline">|</span>

                    <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-bold tracking-wider uppercase">
                        <Shield className="w-3 h-3 shrink-0" />
                        <span className="hidden sm:inline">{t('securePortal')}</span>
                    </span>
                </div>
            </div>
        </div>
    );
}
