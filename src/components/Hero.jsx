import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Code, Database, Brain, Download } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Hero = () => {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);

    const nameText = "Abhishek S";
    const titleText = "Hi, I am";

    return (
        <section className="min-h-screen flex items-center relative overflow-hidden px-6 pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Text Content */}
                <motion.div
                    style={{ y: y2 }}
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, duration: 1 }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 mb-6 backdrop-blur-sm shadow-xl"
                    >
                        <span className="text-cyan-400 font-medium tracking-wide text-sm">Welcome to my portfolio</span>
                    </motion.div>

                    <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
                        <div className="flex flex-wrap gap-x-4">
                            {titleText.split(" ").map((word, i) => (
                                <span key={i} className="inline-block overflow-hidden pb-2">
                                    <motion.span
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.8,
                                            delay: i * 0.1,
                                            ease: [0.6, 0.01, -0.05, 0.95]
                                        }}
                                        className="inline-block"
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-x-4">
                            {nameText.split(" ").map((word, i) => (
                                <span key={i} className="inline-block overflow-hidden pb-2">
                                    <motion.span
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.8,
                                            delay: 0.4 + (i * 0.15),
                                            ease: [0.6, 0.01, -0.05, 0.95]
                                        }}
                                        className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
                                    >
                                        {word}
                                    </motion.span>
                                </span>
                            ))}
                        </div>
                    </h1>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-2xl md:text-3xl text-slate-300 mb-10 font-light leading-relaxed"
                    >
                        Computer Science Engineer <br />
                        <span className="text-cyan-400 font-normal">(Artificial Intelligence and Machine Learning)</span>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="flex flex-wrap gap-4 mb-12"
                    >
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <NavLink
                                to="/projects"
                                className="group flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 text-lg"
                            >
                                View My Work
                                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                            </NavLink>
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <a
                                href="/resume.pdf"
                                download
                                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 border border-slate-700 hover:border-slate-600 text-lg shadow-xl"
                            >
                                <Download size={20} />
                                Resume
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="flex gap-6 pt-8 border-t border-slate-800/50"
                    >
                        {[
                            { icon: Code, label: "Problem Solver", color: "text-cyan-400" },
                            { icon: Brain, label: "ML Enthusiast", color: "text-blue-400" },
                            { icon: Database, label: "Data Driven", color: "text-cyan-400" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5, scale: 1.1 }}
                                className="flex items-center gap-3 text-slate-400 group cursor-default"
                            >
                                <item.icon className={`${item.color} group-hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-all`} />
                                <span className="font-medium group-hover:text-white transition-colors">{item.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Hero Image / Visualization */}
                <motion.div
                    style={{ y: y1 }}
                    initial={{ opacity: 0, x: 100, scale: 0.8 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 80, damping: 15, duration: 1.2, delay: 0.2 }}
                    className="relative hidden md:block"
                >
                    <motion.div
                        animate={{
                            rotate: [0, 5, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 to-blue-600/30 rounded-[3rem] blur-3xl opacity-50 animate-pulse"
                    />
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative w-full aspect-square max-w-lg mx-auto"
                    >
                        <div className="absolute inset-0 bg-slate-800 rounded-[2rem] border border-slate-700/50 flex items-center justify-center overflow-hidden group shadow-2xl">
                            <motion.img
                                whileHover={{ scale: 1.15, rotate: 2 }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                src="/my-portfolio/profile.jpg"
                                alt="Abhishek S"
                                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                            />
                            {/* Overlay sliding gradient on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-6 -right-6 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl animate-bounce" />
                        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
