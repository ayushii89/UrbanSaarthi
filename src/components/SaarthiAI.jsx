import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const SYSTEM_PROMPT = `You are Saarthi AI, the advanced civic intelligence assistant for Tech Saarthi — India's premier AI-powered urban governance platform. Your mission is to provide professional, data-driven, and rapid assistance to citizens regarding:
- Garbage truck tracking & real-time waste management
- Healthcare services, hospital availability & medical record access
- Filing and tracking verified civic complaints
- Rapid emergency SOS dispatching & coordination
- Official city broadcasts & government advisories
- Citizen dashboards, service history & digital identity
Maintain a highly professional, authoritative yet helpful tone. Responses must be concise, accurate, and reflect the production-ready nature of the platform.`;

const QUICK_PROMPTS = [
    { label: '🚛 Track Garbage Truck', msg: 'How do I track the nearest garbage truck?' },
    { label: '🏥 Find Hospital', msg: 'How can I find nearby hospitals?' },
    { label: '📋 File Complaint', msg: 'How do I file a civic complaint?' },
    { label: '🚨 Emergency Help', msg: 'How does the SOS emergency system work?' },
];

export default function SaarthiAI() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Welcome to Tech Saarthi. I am Saarthi AI, your dedicated civic assistant. How may I assist you with city services today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const location = useLocation();
    const { isDark } = useTheme();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    // Early returns must ALWAYS be placed AFTER all hooks (useState, useRef, useEffect)
    // Hide on healthcare pages
    if (location.pathname === '/portal/healthcare' || location.pathname === '/portal/broadcast') return null;

    const generateResponse = (userMsg) => {
        const lower = userMsg.toLowerCase();
        if (lower.includes('garbage') || lower.includes('truck') || lower.includes('waste')) {
            return 'You can track garbage trucks in real-time on the **Live Map** page! 🚛 Navigate to "Garbage Tracking" from the navbar. The system uses GPS to show the nearest truck and estimated arrival time.';
        }
        if (lower.includes('hospital') || lower.includes('health') || lower.includes('doctor')) {
            return 'Head to the **Healthcare** section from the navbar! 🏥 You can search for nearby government hospitals, book OPD appointments, register for lab tests, and even use our AI symptom checker.';
        }
        if (lower.includes('complaint') || lower.includes('report') || lower.includes('issue')) {
            return 'You can file complaints via the **AI Complaints** page! 📋 Our Vision AI can auto-detect issues from photos. Just upload an image of the problem (pothole, garbage, etc.) and our AI will classify and route it automatically.';
        }
        if (lower.includes('sos') || lower.includes('emergency') || lower.includes('help')) {
            return 'In an emergency, go to the **SOS Panic** button in the navbar! 🚨 You can dispatch Police (112), Ambulance (108), or Fire Brigade (101) to your exact GPS location with one tap.';
        }
        if (lower.includes('broadcast') || lower.includes('notice') || lower.includes('news')) {
            return 'Check the **City Broadcasts** section for the latest government notices, advisories, and public announcements! 📢 These are official communications from Delhi municipal authorities.';
        }
        if (lower.includes('profile') || lower.includes('dashboard') || lower.includes('login') || lower.includes('register')) {
            return 'Visit the **Dashboard** page to manage your citizen profile! 👤 You can view your complaints, medical records, and government documents all in one place. Register with your name and phone number.';
        }
        if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('namaste')) {
            return 'Hello! 👋 Welcome to Tech Saarthi. I can assist you with real-time garbage tracking, healthcare access, complaint resolution, and emergency response. What would you like to explore?';
        }
        if (lower.includes('thank')) {
            return 'It is my pleasure to assist. Please feel free to reach out to Saarthi AI for any further civic service needs.';
        }
        return 'I can help you with garbage truck tracking, healthcare services, filing complaints, emergency SOS, city broadcasts, and managing your citizen profile. What would you like to explore? 🏙️';
    };

    const handleSend = (text) => {
        const msg = text || input.trim();
        if (!msg) return;

        setMessages(prev => [...prev, { role: 'user', text: msg }]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const response = generateResponse(msg);
            setMessages(prev => [...prev, { role: 'bot', text: response }]);
            setIsTyping(false);
        }, 800 + Math.random() * 600);
    };

    const fabBg = isDark
        ? 'bg-emerald-600 hover:bg-emerald-500 shadow-[0_8px_30px_rgba(16,185,129,0.4)]'
        : 'bg-emerald-500 hover:bg-emerald-600 shadow-[0_8px_30px_rgba(16,185,129,0.35)]';

    const panelBg = isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200';
    const msgAreaBg = isDark ? 'bg-slate-950' : 'bg-slate-50';
    const botBubble = isDark ? 'bg-slate-800 text-slate-200 border-slate-700' : 'bg-white text-slate-700 border-slate-100';
    const userBubble = 'bg-emerald-500 text-white';
    const inputBg = isDark ? 'bg-slate-800 border-slate-600 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-900';

    return (
        <>
            {/* FAB */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        onClick={() => setIsOpen(true)}
                        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full ${fabBg} text-white flex items-center justify-center cursor-pointer transition-all hover:scale-110 active:scale-95`}
                    >
                        <div className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" />
                        <Sparkles className="w-6 h-6 relative z-10" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className={`fixed bottom-6 right-6 z-50 w-[380px] max-sm:w-[calc(100vw-2rem)] max-sm:right-4 max-sm:bottom-4 rounded-2xl border overflow-hidden flex flex-col ${panelBg}`}
                        style={{ height: '520px', boxShadow: isDark ? '0 25px 60px rgba(0,0,0,0.5)' : '0 25px 60px rgba(0,0,0,0.15)' }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 px-5 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-extrabold text-sm leading-none">Saarthi AI</h3>
                                    <span className="text-emerald-200 text-[10px] font-semibold flex items-center gap-1 mt-0.5">
                                        <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
                                        Online • Civic Assistant
                                    </span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 cursor-pointer transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className={`flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 ${msgAreaBg}`}>
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    {msg.role === 'bot' && (
                                        <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mr-2 mt-1">
                                            <Bot className="w-3.5 h-3.5 text-emerald-600" />
                                        </div>
                                    )}
                                    <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-[13px] font-medium leading-relaxed border ${msg.role === 'user' ? `${userBubble} rounded-br-sm border-transparent` : `${botBubble} rounded-bl-sm`}`}>
                                        {msg.text.split('**').map((part, j) =>
                                            j % 2 === 1 ? <strong key={j}>{part}</strong> : <span key={j}>{part}</span>
                                        )}
                                    </div>
                                    {msg.role === 'user' && (
                                        <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 ml-2 mt-1">
                                            <User className="w-3.5 h-3.5 text-white" />
                                        </div>
                                    )}
                                </div>
                            ))}

                            {isTyping && (
                                <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                        <Bot className="w-3.5 h-3.5 text-emerald-600" />
                                    </div>
                                    <div className={`px-4 py-3 rounded-2xl rounded-bl-sm border ${botBubble} flex gap-1`}>
                                        {[0, 1, 2].map(i => (
                                            <div key={i} className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick prompts — only show if few messages */}
                        {messages.length <= 2 && (
                            <div className={`px-4 py-2 flex gap-2 flex-wrap border-t ${isDark ? 'border-slate-700 bg-slate-900' : 'border-slate-100 bg-white'}`}>
                                {QUICK_PROMPTS.map((p, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSend(p.msg)}
                                        className={`text-[11px] font-bold px-3 py-1.5 rounded-full border cursor-pointer transition-all hover:scale-105 active:scale-95 ${isDark ? 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600'}`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input */}
                        <div className={`px-4 py-3 border-t shrink-0 flex gap-2 ${isDark ? 'border-slate-700 bg-slate-900' : 'border-slate-100 bg-white'}`}>
                            <input
                                ref={inputRef}
                                value={input}
                                onChange={e => setInput(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                                placeholder="Ask Saarthi AI anything..."
                                className={`flex-1 px-4 py-2.5 rounded-xl border text-sm font-medium outline-none transition-all focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 ${inputBg}`}
                            />
                            <button
                                onClick={() => handleSend()}
                                disabled={!input.trim()}
                                className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
