import { motion } from 'framer-motion';
import { User } from 'lucide-react';

export default function ProfileHero({ isLoggedIn, citizen }) {
    const firstName = citizen?.name?.split(' ')[0] || '';

    return (
        <section className="relative py-8 sm:py-10 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-900/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 15 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.4 }} 
                    className="text-center"
                >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] mb-3 uppercase tracking-widest">
                        <User className="w-3 h-3" /> Citizen Profile
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-2 tracking-tight">
                        {isLoggedIn && firstName ? (
                            <>Namaste! <span className="font-bold text-emerald-500">{firstName}</span></>
                        ) : (
                            <>Namaste! <span className="font-bold text-emerald-500">Citizen</span></>
                        )}
                    </h1>
                    <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-medium leading-relaxed">
                        {isLoggedIn 
                            ? 'View your complaint history, medical reports, and all civic activity.' 
                            : 'Sign in to access your personal civic dashboard.'}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
