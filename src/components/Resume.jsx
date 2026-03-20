import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';

const Resume = () => {
    return (
        <section className="py-20 bg-slate-900 border-t border-slate-800/50 border-b">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 p-8 md:p-12 rounded-3xl border border-cyan-500/20 relative overflow-hidden max-w-4xl mx-auto"
                >
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-left">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Check out my Résumé</h2>
                            <p className="text-slate-300">
                                Get a detailed look at my experience, education, and skills.
                            </p>
                        </div>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/resume.pdf" // Placeholder, needs actual file
                            download
                            className="flex items-center gap-2 bg-white text-slate-900 font-bold py-3 px-6 rounded-xl hover:bg-cyan-50 transition-colors shadow-lg"
                        >
                            <Download size={20} />
                            <span>Download PDF</span>
                        </motion.a>
                    </div>

                    {/* Decorative background icon */}
                    <FileText className="absolute -bottom-10 -right-10 text-white/5 w-64 h-64 rotate-12" />
                </motion.div>
            </div>
        </section>
    );
};

export default Resume;
