import { motion, AnimatePresence } from 'framer-motion';
import { User, LogIn, UserPlus } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { getAllStateNames, getDistrictsForState } from '../../utils/stateData';

export default function ProfileLogin({ 
    loginForm, 
    setLoginForm, 
    handleLogin, 
    loginWithDemo, 
    loginError,
    initialRegister = false
}) {
    const [isRegister, setIsRegister] = useState(initialRegister);

    // Update if the prop changes (e.g. user clicks another link while on page)
    useEffect(() => {
        if (initialRegister) setIsRegister(true);
    }, [initialRegister]);

    const onFormSubmit = (e) => {
        e.preventDefault();
        // Decorate the event with the intention
        e.isRegisterIntent = isRegister;
        handleLogin(e);
    };

    return (
        <motion.div 
            key="login" 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0 }}
            className="flex justify-center"
        >
            <div className={`w-full max-w-md bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xl transition-all duration-300`}>
                
                {/* Header Switcher */}
                <div className="flex bg-slate-50 border-b border-slate-200">
                    <button 
                        onClick={() => setIsRegister(false)}
                        className={`flex-1 p-4 text-sm font-extrabold uppercase tracking-widest transition-all ${!isRegister ? 'text-brand border-b-2 border-brand bg-white' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Sign In
                    </button>
                    <button 
                        onClick={() => setIsRegister(true)}
                        className={`flex-1 p-4 text-sm font-extrabold uppercase tracking-widest transition-all ${isRegister ? 'text-brand border-b-2 border-brand bg-white' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        Register
                    </button>
                </div>

                <div className={`p-6 sm:p-8 text-white text-center transition-colors duration-500 ${isRegister ? 'bg-gradient-to-br from-emerald-500 to-emerald-700' : 'bg-gradient-to-br from-slate-800 to-slate-900'}`}>
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                        {isRegister ? <UserPlus className="w-8 h-8" /> : <LogIn className="w-8 h-8" />}
                    </div>
                    <h2 className="text-2xl font-extrabold">{isRegister ? 'Citizen Registration' : 'Welcome Back'}</h2>
                    <p className="text-sm opacity-90 mt-1.5">{isRegister ? 'Create your civic profile' : 'Sign in to your civic dashboard'}</p>
                </div>

                <form onSubmit={onFormSubmit} className="p-5 sm:p-8">
                    
                    <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number *</label>
                        <input 
                            required 
                            type="tel" 
                            value={loginForm.phone} 
                            onChange={e => setLoginForm(p => ({ ...p, phone: e.target.value }))} 
                            placeholder="+91 98765 43210" 
                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                        />
                    </div>

                    <AnimatePresence mode="popLayout">
                        {isRegister && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                                animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                                exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-4 pt-2">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name *</label>
                                    <input 
                                        required={isRegister}
                                        type="text" 
                                        value={loginForm.name} 
                                        onChange={e => setLoginForm(p => ({ ...p, name: e.target.value }))} 
                                        placeholder="Your full name" 
                                        className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                        Email <span className="font-medium opacity-60 normal-case tracking-normal">(optional)</span>
                                    </label>
                                    <input 
                                        type="email" 
                                        value={loginForm.email} 
                                        onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))} 
                                        placeholder="yourname@email.com" 
                                        className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Age *</label>
                                        <input 
                                            type="number" 
                                            min="1" 
                                            max="120" 
                                            required={isRegister}
                                            value={loginForm.age} 
                                            onChange={e => setLoginForm(p => ({ ...p, age: e.target.value }))} 
                                            placeholder="25" 
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Blood Group *</label>
                                        <select 
                                            required={isRegister}
                                            value={loginForm.bloodGroup} 
                                            onChange={e => setLoginForm(p => ({ ...p, bloodGroup: e.target.value }))} 
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none cursor-pointer appearance-auto focus:border-brand focus:ring-2 focus:ring-brand/20"
                                        >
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
                                <div className="mb-4">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                        Address <span className="font-medium opacity-60 normal-case tracking-normal">(optional)</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        value={loginForm.address} 
                                        onChange={e => setLoginForm(p => ({ ...p, address: e.target.value }))} 
                                        placeholder="Your address" 
                                        className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                    />
                                </div>
                                {/* State & District */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">State</label>
                                        <select
                                            value={loginForm.state || ''}
                                            onChange={e => setLoginForm(p => ({ ...p, state: e.target.value, district: '' }))}
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none cursor-pointer appearance-auto focus:border-brand focus:ring-2 focus:ring-brand/20"
                                        >
                                            <option value="">Select State</option>
                                            {getAllStateNames().map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">District</label>
                                        <select
                                            value={loginForm.district || ''}
                                            onChange={e => setLoginForm(p => ({ ...p, district: e.target.value }))}
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none cursor-pointer appearance-auto focus:border-brand focus:ring-2 focus:ring-brand/20"
                                        >
                                            <option value="">Select District</option>
                                            {getDistrictsForState(loginForm.state).map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">City</label>
                                        <input 
                                            type="text" 
                                            value={loginForm.city || ''} 
                                            onChange={e => setLoginForm(p => ({ ...p, city: e.target.value }))} 
                                            placeholder="Your city" 
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Pincode</label>
                                        <input 
                                            type="text" 
                                            maxLength={6}
                                            value={loginForm.pincode || ''} 
                                            onChange={e => setLoginForm(p => ({ ...p, pincode: e.target.value }))} 
                                            placeholder="110001" 
                                            className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                        />
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                                        Aadhaar No. <span className="font-medium opacity-60 normal-case tracking-normal">(optional)</span>
                                    </label>
                                    <input 
                                        type="text" 
                                        maxLength={14} 
                                        value={loginForm.aadhaar} 
                                        onChange={e => setLoginForm(p => ({ ...p, aadhaar: e.target.value }))} 
                                        placeholder="XXXX XXXX XXXX" 
                                        className="w-full p-3.5 px-4 rounded-xl border-1.5 border-slate-200 bg-slate-50 font-inherit text-sm text-slate-900 transition-all outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" 
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {loginError && (
                        <div className="p-3 px-4 mt-2 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold mb-4 text-center">
                            {loginError}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className={`mt-4 w-full p-4 text-white font-extrabold text-base rounded-xl border-none cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95 ${isRegister ? 'bg-linear-to-r from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-500/30' : 'bg-linear-to-r from-slate-800 to-slate-900 shadow-lg shadow-slate-900/30'}`}
                    >
                        {isRegister ? <><UserPlus className="w-5 h-5" /> Register Profile</> : <><LogIn className="w-5 h-5" /> Sign In securely</>}
                    </button>

                    <div className="mt-6 text-center">
                        <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase mb-4">
                            <div className="flex-1 h-px bg-slate-200" />
                            <span>Quick Access</span>
                            <div className="flex-1 h-px bg-slate-200" />
                        </div>
                        <button 
                            type="button"
                            onClick={loginWithDemo} 
                            className="w-full p-3 rounded-xl border-1.5 border-dashed border-brand bg-brand/5 text-brand text-sm font-bold cursor-pointer flex items-center justify-center gap-2 transition-all hover:bg-brand/10 active:scale-95"
                        >
                            ✨ Login with Demo Credentials
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
}
