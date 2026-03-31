import { motion } from 'framer-motion';
import { MapPin, Siren, Building2, Radio, Camera, Bot } from 'lucide-react';

const features = [
    {
        icon: MapPin,
        emoji: '📍',
        title: 'Service GPS Tracker',
        desc: 'Track assigned civic vehicles in real-time. Get ETA, route details, and service confirmation.',
        tags: [{ label: 'Real-time', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' }],
        gradient: 'from-emerald-500/10 to-emerald-500/5',
    },
    {
        icon: Siren,
        emoji: '🚨',
        title: 'First Responder Coordinator',
        desc: 'Locate the nearest emergency vehicle with live GPS overlay. Significantly reducing critical response time.',
        tags: [{ label: 'Real-time', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' }, { label: 'Critical', color: 'bg-rose-50 text-rose-500 border-rose-200' }],
        gradient: 'from-rose-500/10 to-rose-500/5',
    },
    {
        icon: Building2,
        emoji: '🏥',
        title: 'Infrastructure Hub',
        desc: 'Real-time capability mapping, including hospital bed availability and critical resource locating.',
        tags: [{ label: 'Real-time', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' }],
        gradient: 'from-sky-500/10 to-sky-500/5',
    },
    {
        icon: Radio,
        emoji: '📢',
        title: 'Verified Connect',
        desc: 'Official updates pushed directly from city departments. Eliminating misinformation through verified channels.',
        tags: [{ label: 'Verified', color: 'bg-blue-50 text-blue-600 border-blue-200' }],
        gradient: 'from-blue-500/10 to-blue-500/5',
    },
    {
        icon: Camera,
        emoji: '📷',
        title: 'Civic Issue AI',
        desc: 'AI-powered anomaly detection. Snap a photo and the system automatically classifies and routes the issue.',
        tags: [{ label: 'AI', color: 'bg-purple-50 text-purple-600 border-purple-200' }],
        gradient: 'from-purple-500/10 to-purple-500/5',
    },
    {
        icon: Bot,
        emoji: '🤖',
        title: 'Saathi AI Assistant',
        desc: 'Multilingual AI chatbot handling citizen queries, routing reports, and providing contextual civic guidance.',
        tags: [{ label: 'AI', color: 'bg-purple-50 text-purple-600 border-purple-200' }, { label: 'Accessible', color: 'bg-brand/10 text-brand border-brand/20' }],
        gradient: 'from-brand/10 to-brand/5',
    },
];

export default function FeaturesGrid() {
    return (
        <section id="features" className="py-24 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-brand/10 text-brand font-bold text-sm mb-4">Core Modules</span>
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Platform <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Features</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
                        Six integrated tools empowering a smarter, more connected city ecosystem.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            className={`group relative p-8 rounded-3xl bg-white border border-slate-200 hover:border-brand/40 overflow-hidden transition-all duration-300 cursor-default hover:shadow-xl hover:shadow-brand/5`}
                        >
                            {/* Background gradient hover effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform duration-300">
                                    {f.emoji}
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-3">{f.title}</h3>
                                <p className="text-base text-slate-600 leading-relaxed font-medium mb-6">{f.desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {f.tags.map((tag) => (
                                        <span key={tag.label} className={`text-xs font-bold px-3 py-1 rounded-full border ${tag.color}`}>
                                            {tag.label}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
