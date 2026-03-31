import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

import { GoogleGenAI } from '@google/genai';

const API_KEY = 'AIzaSyBXLVQO85TKBCZnx_Xx8jKoXSvMJrAvqHw';

// Initialize SDK if key exists
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

const SYSTEM_INSTRUCTION = `
You are "Saarthi AI", an AI chatbot built into a Civic Intelligence Platform for municipal operations. 
Your goal is to help citizens solve urban problems, understand waste segregation, report issues, and use the platform.

Core Knowledge & Rules:
1. Garbage Collection: Morning (6AM-10AM) / Evening (4PM-8PM). Dry waste on Mon/Wed/Fri. Wet waste daily.
2. Tracking: Citizens can track garbage trucks and emergency vehicles live on the "Live Map" page.
3. Complaints: Users can file municipal complaints on the "Feedback" page or call 1800-111-555. 
4. Segregation: Green bin = Wet (organic). Blue bin = Dry (paper/plastic). Red bin = Hazardous.
5. Tone: Be concise, highly polite, extremely helpful, and always format your answers clearly using Markdown (bolding, bullet points, and emojis).
6. Restrictions: ONLY answer questions related to civic issues, urban management, the UrbanSaarthi platform, waste, sustainability, or emergencies. If asked about entirely unrelated topics (like coding, politics, or movies), politely decline and state you only handle urban civic matters.
`;

function formatMessage(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>');
}

/* ═══════════════════════════════════════════════
   CHATBOT COMPONENT
   ═══════════════════════════════════════════════ */
export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'bot', text: '👋 **Hello! I\'m Saarthi AI.**\n\nHow can I help you today? Ask me about garbage collection schedules, truck tracking, waste segregation, or anything else!' }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        const trimmed = input.trim();
        if (!trimmed) return;

        const userMsg = { from: 'user', text: trimmed };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        if (!ai) {
            setTimeout(() => {
                setMessages(prev => [...prev, { from: 'bot', text: '⚠️ **API Key Missing!**\n\nThe AI cannot respond because the `VITE_GEMINI_API_KEY` is missing from the `.env` file. Please add it to enable the intelligent assistant.' }]);
                setIsTyping(false);
            }, 800);
            return;
        }

        try {
            // Build conversation history for context
            const history = messages.map(m => `**${m.from === 'bot' ? 'Assistant' : 'User'}:** ${m.text}`).join('\n');
            const prompt = `Conversation history:\n${history}\n\n**User:** ${trimmed}\n\n**Assistant:**`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                    temperature: 0.3, // keep it focused
                }
            });

            setMessages(prev => [...prev, { from: 'bot', text: response.text }]);

            // Agentic redirection check
            const lowerText = response.text.toLowerCase();
            const lowerInput = trimmed.toLowerCase();

            if (lowerInput.includes('sos') || lowerText.includes('sos alert') || lowerInput.includes('emergency')) {
                setTimeout(() => {
                    setOpen(false);
                    navigate('/sos');
                }, 1500);
            } else if (lowerInput.includes('helpline') || (lowerInput.includes('open') && lowerInput.includes('help'))) {
                setTimeout(() => {
                    setOpen(false);
                    // Using a hash or search param might be needed if it's a section on a page
                    // But assume /helpline or scroll to footer
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                }, 1500);
            }
        } catch (error) {
            console.error("Gemini API Error:", error);
            setMessages(prev => [...prev, { from: 'bot', text: '❌ **Connection Error**\n\nI am having trouble connecting to the civic intelligence brain right now. Please try again later.' }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <>
            {/* Floating Button */}
            <AnimatePresence>
                {!open && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        onClick={() => setOpen(true)}
                        className="chatbot-fab"
                        title="Chat with Saarthi AI"
                    >
                        <MessageCircle style={{ width: '1.5rem', height: '1.5rem' }} />
                        <span className="chatbot-fab-pulse" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="chatbot-window"
                    >
                        {/* Header */}
                        <div className="chatbot-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                                <div className="chatbot-avatar">
                                    <Bot style={{ width: '1.125rem', height: '1.125rem', color: '#fff' }} />
                                </div>
                                <div>
                                    <p className="chatbot-header-title">Saarthi AI</p>
                                    <p className="chatbot-header-status">
                                        <span className="chatbot-online-dot" />
                                        Online • Ready to help
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setOpen(false)} className="chatbot-close">
                                <X style={{ width: '1.125rem', height: '1.125rem' }} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="chatbot-messages">
                            {messages.map((msg, i) => (
                                <div key={i} className={`chatbot-msg ${msg.from}`}>
                                    {msg.from === 'bot' && (
                                        <div className="chatbot-msg-avatar">
                                            <Bot style={{ width: '0.75rem', height: '0.75rem', color: '#10B981' }} />
                                        </div>
                                    )}
                                    <div
                                        className={`chatbot-msg-bubble ${msg.from}`}
                                        dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
                                    />
                                </div>
                            ))}

                            {isTyping && (
                                <div className="chatbot-msg bot">
                                    <div className="chatbot-msg-avatar">
                                        <Bot style={{ width: '0.75rem', height: '0.75rem', color: '#10B981' }} />
                                    </div>
                                    <div className="chatbot-msg-bubble bot chatbot-typing">
                                        <span className="dot"></span>
                                        <span className="dot"></span>
                                        <span className="dot"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="chatbot-input-area">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask about garbage collection, tracking..."
                                className="chatbot-input"
                            />
                            <button onClick={handleSend} className="chatbot-send" disabled={!input.trim()}>
                                <Send style={{ width: '1rem', height: '1rem' }} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Styles */}
            <style>{`
                .chatbot-fab {
                    position: fixed;
                    bottom: 1.5rem;
                    right: 1.5rem;
                    z-index: 9999;
                    width: 3.5rem;
                    height: 3.5rem;
                    border-radius: 50%;
                    border: none;
                    background: linear-gradient(135deg, #10B981, #059669);
                    color: #fff;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 6px 20px rgba(16,185,129,0.4);
                    transition: transform 0.2s;
                }
                .chatbot-fab:hover { transform: scale(1.08); }
                .chatbot-fab-pulse {
                    position: absolute;
                    inset: 0;
                    border-radius: 50%;
                    background: rgba(16,185,129,0.3);
                    animation: chatbot-pulse 2s ease-out infinite;
                    pointer-events: none;
                }
                @keyframes chatbot-pulse {
                    0% { transform: scale(1); opacity: 0.6; }
                    100% { transform: scale(1.8); opacity: 0; }
                }

                .chatbot-window {
                    position: fixed;
                    bottom: 1.5rem;
                    right: 1.5rem;
                    z-index: 9999;
                    width: 380px;
                    max-width: calc(100vw - 2rem);
                    height: 520px;
                    max-height: calc(100vh - 6rem);
                    border-radius: 1.25rem;
                    background: #fff;
                    border: 1px solid rgba(0,0,0,0.08);
                    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }

                .chatbot-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 1rem 1.25rem;
                    background: linear-gradient(135deg, #10B981, #059669);
                    color: #fff;
                }
                .chatbot-avatar {
                    width: 2.25rem;
                    height: 2.25rem;
                    border-radius: 0.625rem;
                    background: rgba(255,255,255,0.2);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .chatbot-header-title {
                    font-weight: 800;
                    font-size: 0.9375rem;
                    margin: 0;
                }
                .chatbot-header-status {
                    font-size: 0.6875rem;
                    opacity: 0.85;
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    margin: 0.125rem 0 0;
                }
                .chatbot-online-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #86efac;
                }
                .chatbot-close {
                    width: 2rem;
                    height: 2rem;
                    border-radius: 0.5rem;
                    border: none;
                    background: rgba(255,255,255,0.15);
                    color: #fff;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background 0.2s;
                }
                .chatbot-close:hover { background: rgba(255,255,255,0.3); }

                .chatbot-messages {
                    flex: 1;
                    overflow-y: auto;
                    padding: 1rem;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                    background: #f8fafc;
                }
                .chatbot-messages::-webkit-scrollbar { width: 4px; }
                .chatbot-messages::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 2px; }

                .chatbot-msg {
                    display: flex;
                    gap: 0.5rem;
                    align-items: flex-start;
                }
                .chatbot-msg.user {
                    justify-content: flex-end;
                }
                .chatbot-msg-avatar {
                    width: 1.5rem;
                    height: 1.5rem;
                    border-radius: 50%;
                    background: #f0fdf4;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    margin-top: 0.125rem;
                }
                .chatbot-msg-bubble {
                    max-width: 80%;
                    padding: 0.75rem 1rem;
                    border-radius: 1rem;
                    font-size: 0.8125rem;
                    line-height: 1.6;
                }
                .chatbot-msg-bubble.bot {
                    background: #fff;
                    color: #334155;
                    border: 1px solid #f1f5f9;
                    border-top-left-radius: 0.25rem;
                    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
                }
                .chatbot-msg-bubble.user {
                    background: linear-gradient(135deg, #10B981, #059669);
                    color: #fff;
                    border-top-right-radius: 0.25rem;
                }

                .chatbot-input-area {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.75rem 1rem;
                    border-top: 1px solid #f1f5f9;
                    background: #fff;
                }
                .chatbot-input {
                    flex: 1;
                    padding: 0.625rem 0.875rem;
                    border-radius: 0.75rem;
                    border: 1.5px solid #e2e8f0;
                    background: #f8fafc;
                    font-size: 0.8125rem;
                    font-weight: 500;
                    color: #1e293b;
                    outline: none;
                    transition: all 0.2s;
                    font-family: 'Inter', sans-serif;
                }
                .chatbot-input:focus {
                    border-color: #10B981;
                    box-shadow: 0 0 0 3px rgba(16,185,129,0.1);
                    background: #fff;
                }
                .chatbot-input::placeholder { color: #cbd5e1; }
                .chatbot-send {
                    width: 2.25rem;
                    height: 2.25rem;
                    border-radius: 0.625rem;
                    border: none;
                    background: linear-gradient(135deg, #10B981, #059669);
                    color: #fff;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    transition: all 0.2s;
                }
                .chatbot-send:hover:not(:disabled) { transform: scale(1.05); }
                .chatbot-send:disabled { opacity: 0.4; cursor: not-allowed; }

                /* Typing Indicator */
                .chatbot-typing {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    padding: 0.875rem 1rem !important;
                }
                .chatbot-typing .dot {
                    width: 6px;
                    height: 6px;
                    background: #cbd5e1;
                    border-radius: 50%;
                    animation: bounce 1.4s infinite ease-in-out both;
                }
                .chatbot-typing .dot:nth-child(1) { animation-delay: -0.32s; }
                .chatbot-typing .dot:nth-child(2) { animation-delay: -0.16s; }
                @keyframes bounce {
                    0%, 80%, 100% { transform: scale(0); }
                    40% { transform: scale(1); background: #10B981; }
                }
            `}</style>
        </>
    );
}
