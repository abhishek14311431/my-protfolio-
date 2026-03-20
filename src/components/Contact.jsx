import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="inline-block p-1 rounded-full bg-slate-800/50 mb-6">
                        <span className="bg-slate-800 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Get in Touch
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Let's Work Together
                    </h2>

                    <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
                        feel free to reach out to me!
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="flex flex-col md:flex-row justify-center gap-6"
                    >
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="mailto:abhishekyadavv4567@gmail.com"
                            className="flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40"
                        >
                            <Mail size={20} />
                            <span>Say Hello</span>
                        </motion.a>

                        <div className="flex justify-center gap-4 items-center">
                            {[
                                { icon: Linkedin, url: 'https://linkedin.com/in/abhishek18', color: 'hover:text-blue-400' },
                                { icon: Github, url: 'https://github.com/abhishek14311431', color: 'hover:text-white' }
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`p-4 bg-slate-800 rounded-full text-slate-400 ${social.color} hover:bg-slate-700 transition-all border border-slate-700 hover:border-slate-600 shadow-xl`}
                                >
                                    <social.icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
