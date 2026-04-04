import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    MessageSquare, BarChart3, ClipboardCheck, PenTool,
    Megaphone, Flag, HelpCircle, Podcast
} from 'lucide-react';

const ENGAGEMENT_ITEMS = [
    {
        id: 'discuss',
        label: 'Discuss',
        icon: MessageSquare,
        color: '#3b82f6',
        bg: '#eff6ff',
        description: 'Join civic discussions with fellow citizens',
        link: '/community',
    },
    {
        id: 'poll',
        label: 'Poll/Survey',
        icon: BarChart3,
        color: '#f59e0b',
        bg: '#fffbeb',
        description: 'Participate in city polls and surveys',
        link: '/community',
    },
    {
        id: 'task',
        label: 'Do/Task',
        icon: ClipboardCheck,
        color: '#10b981',
        bg: '#ecfdf5',
        description: 'Complete civic tasks for your ward',
        link: '/complaints',
    },
    {
        id: 'blog',
        label: 'Blog',
        icon: PenTool,
        color: '#ef4444',
        bg: '#fef2f2',
        description: 'Read and write civic blog posts',
        link: '/community',
    },
    {
        id: 'campaign',
        label: 'Campaign',
        icon: Megaphone,
        color: '#6366f1',
        bg: '#eef2ff',
        description: 'Start or join civic campaigns',
        link: '/community',
    },
    {
        id: 'pledge',
        label: 'Pledge',
        icon: Flag,
        color: '#ec4899',
        bg: '#fdf2f8',
        description: 'Take pledges for a better city',
        link: '/community',
    },
    {
        id: 'quiz',
        label: 'Quiz',
        icon: HelpCircle,
        color: '#8b5cf6',
        bg: '#f5f3ff',
        description: 'Test your civic awareness',
        link: '/community',
    },
    {
        id: 'podcast',
        label: 'Podcast',
        icon: Podcast,
        color: '#f97316',
        bg: '#fff7ed',
        description: 'Listen to civic governance podcasts',
        link: '/community',
    },
];

export default function CitizenEngagement() {
    const [hoveredId, setHoveredId] = useState(null);
    const navigate = useNavigate();

    const isLoggedIn = sessionStorage.getItem('urbansaarthi_citizen') !== null;

    const handleClick = (item) => {
        if (!isLoggedIn) {
            navigate('/profile');
        } else {
            navigate(item.link);
        }
    };

    return (
        <section className="py-16 sm:py-20 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/3 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-10 sm:mb-14"
                >
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-600 font-bold text-[11px] mb-4 uppercase tracking-widest">
                        👥 Citizen Engagement
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                        Community
                    </h2>
                    <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto font-medium leading-relaxed">
                        Empowering your voice to shape a smarter, cleaner, and better city
                    </p>
                </motion.div>

                {/* Engagement Grid */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-5 md:gap-6">
                    {ENGAGEMENT_ITEMS.map((item, i) => {
                        const Icon = item.icon;
                        const isHovered = hoveredId === item.id;

                        return (
                            <motion.button
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06, duration: 0.4 }}
                                onClick={() => handleClick(item)}
                                onMouseEnter={() => setHoveredId(item.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className="flex flex-col items-center gap-3 cursor-pointer border-none bg-transparent p-0 group"
                                title={item.description}
                            >
                                <div
                                    className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm"
                                    style={{
                                        background: isHovered ? item.color : item.bg,
                                        border: isHovered ? `2px solid ${item.color}` : '2px solid transparent',
                                        transform: isHovered ? 'translateY(-4px) scale(1.05)' : 'translateY(0) scale(1)',
                                        boxShadow: isHovered
                                            ? `0 8px 25px ${item.color}30, 0 2px 8px ${item.color}15`
                                            : '0 1px 3px rgba(0,0,0,0.06)',
                                    }}
                                >
                                    <Icon
                                        className="w-7 h-7 sm:w-8 sm:h-8 transition-colors duration-300"
                                        style={{ color: isHovered ? '#ffffff' : item.color }}
                                        strokeWidth={1.8}
                                    />
                                </div>
                                <span
                                    className="text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 px-3 py-1.5 rounded-lg"
                                    style={{
                                        color: isHovered ? item.color : '#64748b',
                                        background: isHovered ? `${item.color}12` : 'transparent',
                                        border: isHovered ? `1.5px solid ${item.color}30` : '1.5px solid transparent',
                                        boxShadow: isHovered ? `0 1px 4px ${item.color}10` : 'none',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
