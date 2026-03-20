import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Core Languages",
            skills: ["Python", "Java", "C++", "SQL", "JavaScript", "C"]
        },
        {
            title: "AI & Machine Learning",
            skills: ["TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Computer Vision"]
        },
        {
            title: "Databases & Cloud",
            skills: ["MySQL", "MongoDB", "Git", "GitHub"]
        },
        {
            title: "Professional Skills",
            skills: ["Data Structures & Algorithms", "Problem Solving", "Team Leadership", "Project Management"]
        }
    ];

    return (
        <section className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Technical Arsenal</h1>
                    <p className="text-xl text-slate-400 max-w-2xl">
                        The tools and technologies I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skillCategories.map((category, i) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{
                                scale: 1.02,
                                rotateX: 2,
                                rotateY: -2,
                                transition: { duration: 0.4 }
                            }}
                            transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
                            className="glass-card p-10 rounded-[2.5rem] relative group perspective-1000"
                        >
                            <div className="absolute top-6 right-8 text-cyan-500/20 group-hover:text-cyan-500/40 transition-colors">
                                <Code size={60} />
                            </div>
                            <h3 className="text-3xl font-bold text-white mb-8 relative flex items-center gap-4">
                                <span className="w-12 h-1 bg-cyan-500 rounded-full inline-block group-hover:w-20 transition-all duration-500"></span>
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                {category.skills.map((skill, si) => (
                                    <motion.span
                                        key={skill}
                                        whileHover={{
                                            scale: 1.1,
                                            backgroundColor: "rgba(34, 211, 238, 0.2)",
                                            borderColor: "rgba(34, 211, 238, 0.5)"
                                        }}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: (i * 0.1) + (si * 0.05) }}
                                        className="bg-slate-900/50 backdrop-blur-md text-slate-100 px-5 py-2.5 rounded-2xl border border-slate-700/50 text-lg font-medium transition-all cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
