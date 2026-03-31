import { motion } from 'framer-motion';

const techs = [
    'React.js', 'Node.js', 'PostgreSQL', 'Redis', 'Mapbox',
    'TensorFlow', 'WebSockets', 'OpenAPI', 'Docker', 'Kubernetes',
    'OAuth 2.0', 'Python ML',
];

export default function TechStack() {
    return (
        <section className="py-24 lg:py-32 bg-slate-50 border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-slate-200 text-slate-700 font-bold text-sm mb-4">Enterprise Grade</span>
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                        Powered By{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-400">Modern Tech</span>
                    </h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
                        A robust, scalable architecture designed for zero downtime and maximum security.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
                >
                    {techs.map((tech, i) => (
                        <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.4 }}
                            className="px-6 py-3 rounded-2xl bg-white border border-slate-200 text-base font-bold text-slate-600 hover:text-brand hover:border-brand/30 hover:bg-brand/5 hover:shadow-lg hover:shadow-brand/5 hover:-translate-y-1 transition-all duration-300 cursor-default"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
