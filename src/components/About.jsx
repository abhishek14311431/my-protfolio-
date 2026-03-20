import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Code, Trophy, Github } from 'lucide-react';

const About = () => {
    return (
        <section className="min-h-screen py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-16 relative">
                        About Me
                        <span className="absolute -bottom-4 left-0 w-24 h-2 bg-cyan-500 rounded-full"></span>
                    </h1>

                    <div className="grid md:grid-cols-2 gap-16 mb-20">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-8 text-lg md:text-xl text-slate-300 leading-relaxed font-light"
                        >
                            <p>
                                Hello! I'm <strong className="text-white">Abhishek S</strong>, a passionate Computer Science student specializing in <strong className="text-cyan-400">Artificial Intelligence and Machine Learning</strong>.
                            </p>
                            <p>
                                My journey in tech is driven by a curiosity to solve real-world problems. Whether it's optimizing algorithms for competitive programming or building predictive models for construction costs, I love diving deep into data and logic.
                            </p>
                            <p>
                                With a CGPA of <strong className="text-white">6.73</strong> and a diverse portfolio of projects, I am constantly pushing the boundaries of what I can build. I believe in writing clean, efficient code and creating user-centric solutions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="grid grid-cols-1 gap-6"
                        >
                            <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-shadow hover:shadow-2xl hover:shadow-cyan-500/5">
                                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <Trophy className="text-yellow-400" /> Key Achievements
                                </h3>
                                <ul className="space-y-4 text-slate-300 text-lg">
                                    {[
                                        "\"Best Performer\" at Mantha Architects Internship",
                                        "First Place in Inter-college Aptitude Competition",
                                        "Excellence in Competitive Programming Challenges"
                                    ].map((item, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.6 + (i * 0.1) }}
                                            className="flex items-start gap-3"
                                        >
                                            <span className="text-cyan-400 mt-1.5 min-w-[6px] h-[6px] rounded-full bg-cyan-400"></span>
                                            <span>{item}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    </div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="text-3xl font-bold text-white mb-10"
                    >
                        Education Journey
                    </motion.h2>
                    <div className="space-y-8 relative border-l-2 border-slate-800 ml-3 md:ml-6 pl-8 md:pl-12 pb-4">
                        {[
                            { title: "Bachelor of Technology (AI & ML)", sub: "Lovely Professional University | 2023 - Present", detail: "CGPA: 6.73", color: "bg-cyan-500" },
                            { title: "Pre-University Course (Science)", sub: "Expert PU College, Valachil | Completed 2023", detail: "Percentage: 89.4%", color: "bg-slate-600" },
                            { title: "Secondary School", sub: "Jain Public School | Completed 2021", detail: "Percentage: 83.8%", color: "bg-slate-600" }
                        ].map((edu, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1 + (i * 0.2), duration: 0.5 }}
                                className="relative"
                            >
                                <span className={`absolute -left-[41px] md:-left-[59px] top-1 h-5 w-5 rounded-full border-4 border-slate-900 ${edu.color}`}></span>
                                <h3 className="text-2xl font-bold text-white">{edu.title}</h3>
                                <p className="text-cyan-400 text-lg font-medium mb-2">{edu.sub}</p>
                                <p className="text-slate-400">{edu.detail}</p>
                            </motion.div>
                        ))}
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl font-bold text-white mb-10 mt-20"
                    >
                        Coding Profiles
                    </motion.h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {[
                            { name: 'LeetCode', url: 'https://leetcode.com/u/abhishek1431/', icon: <Code className="text-yellow-500" /> },
                            { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/user/abhishekis007/', icon: <Trophy className="text-green-500" /> },
                            { name: 'GitHub', url: 'https://github.com/abhishek14311431', icon: <Github className="text-white" /> }
                        ].map((profile, i) => (
                            <motion.a
                                key={profile.name}
                                href={profile.url}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5, scale: 1.05 }}
                                transition={{ delay: 0.4 + (i * 0.1) }}
                                className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all flex flex-col items-center gap-4 text-center group"
                            >
                                <div className="p-4 bg-slate-900 rounded-xl group-hover:bg-slate-700 transition-colors">
                                    {profile.icon}
                                </div>
                                <span className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{profile.name}</span>
                                <span className="text-sm text-slate-400">View Profile</span>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
