import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ChevronRight, ArrowRight } from 'lucide-react';

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotate: index % 2 === 0 ? -5 : 5 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        whileHover={{
            y: -15,
            rotateX: 10,
            rotateY: index % 2 === 0 ? 5 : -5,
            transition: { duration: 0.4, ease: "easeOut" }
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="group relative perspective-1000"
    >
        <div className="glass-card rounded-3xl overflow-hidden h-full flex flex-col transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(8,112,184,0.3)] group-hover:border-cyan-500/50">
            {/* Project Image */}
            <div className="relative h-64 overflow-hidden">
                <motion.img
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.8 }}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:grayscale-0 grayscale-[30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />

                {/* Tech Badges on Image */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="bg-cyan-500/20 backdrop-blur-md text-cyan-300 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/30"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="p-8 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors uppercase tracking-tight">
                        {project.title}
                    </h3>
                    <div className="flex gap-3">
                        <motion.a
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-white transition-colors p-2 bg-slate-800/50 rounded-full"
                        >
                            <Github size={20} />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.2, rotate: -10 }}
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-400 hover:text-white transition-colors p-2 bg-slate-800/50 rounded-full"
                        >
                            <ExternalLink size={20} />
                        </motion.a>
                    </div>
                </div>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed line-clamp-3">
                    {project.description}
                </p>

                <div className="pt-6 border-t border-slate-700/50">
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                            <motion.span
                                key={tech}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 + (i * 0.05) }}
                                className="text-sm font-medium text-cyan-300 bg-cyan-950/30 border border-cyan-500/20 px-3 py-1.5 rounded-full"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
);

const Projects = () => {
    const projects = [
        {
            title: "AI & Cost Prediction System",
            description: "Built an AI system to select interior/exterior designs using cosine similarity and KNN. Developed a Random Forest regression model to predict construction costs accurately.",
            tech: ["Python", "Scikit-learn", "Random Forest", "KNN", "Flask"],
            github: "https://github.com/abhishek14311431",
            link: null
        },
        {
            title: "Behavioral Authentication System",
            description: "Zero-trust continuous authentication system using behavioral biometrics. Achieved 92-97% accuracy with unauthorized access detection within 2-6 seconds.",
            tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
            github: "https://github.com/abhishek14311431",
            link: null
        },
        {
            title: "Air & Water Quality Monitoring",
            description: "Designed an IoT-based system to monitor air and water quality parameters in real-time. Implemented data visualization and alert mechanisms for hazard detection.",
            tech: ["IoT", "Arduino/Raspberry Pi", "Sensors", "Data Visualization"],
            github: "https://github.com/abhishek14311431",
            link: null
        },
        {
            title: "Construction Cost Regression Model",
            description: "Built a Random Forest regression model during internship to predict interior, exterior, and structural costs. Modeled inflation-adjusted cost patterns.",
            tech: ["Python", "Random Forest", "Data Analysis"],
            github: "https://github.com/abhishek14311431",
            link: null
        }
    ];

    return (
        <section className="min-h-screen py-20 px-6">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <span className="text-cyan-400 font-bold tracking-wider text-sm uppercase mb-4 block">Selected Works</span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Featured Projects</h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        A collection of projects showcasing my expertise in AI/ML, Data Science, and Software Development.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="https://github.com/abhishek14311431"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-white font-bold text-lg hover:text-cyan-400 transition-colors group"
                    >
                        View More on GitHub
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
