import { motion } from 'framer-motion';

const impacts = [
    { value: '43L', label: 'Homes Mapped', sub: 'Comprehensive city coverage' },
    { value: '11K', label: 'Incidents Tracked', sub: 'Daily civic engagements' },
    { value: '100%', label: 'Transparency', sub: 'Open data ecosystem' },
    { value: '₹0', label: 'Hardware Cost', sub: 'Pure software deployment' },
    { value: '24/7', label: 'Availability', sub: 'Always-on infrastructure' },
    { value: 'ISO', label: 'Compliant', sub: 'Bank-grade security standards' },
];

export default function ImpactSection() {
    return (
        <section id="impact" className="py-24 lg:py-32 bg-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand/5 rounded-full blur-[100px] -z-10 -translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-slate-100 text-slate-700 font-bold text-sm mb-4">The Metrics</span>
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Scale of <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-400">Impact</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
                        Building the foundation for sustainable, responsive city management.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {impacts.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.5 }}
                            className="p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 hover:-translate-y-1 transition-all duration-300 group"
                        >
                            <p className="text-5xl font-black text-brand mb-2 group-hover:scale-110 transition-transform origin-left">
                                {item.value}
                            </p>
                            <p className="text-xl text-slate-900 font-bold mb-2">{item.label}</p>
                            <p className="text-sm text-slate-500 font-medium">{item.sub}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
