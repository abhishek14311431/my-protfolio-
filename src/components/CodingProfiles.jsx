import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Cpu } from 'lucide-react';

const ProfileCard = ({ platform, link, icon: Icon, color, delay }) => (
    <motion.a
        href={link}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        whileHover={{ y: -5, scale: 1.05 }}
        className={`flex flex-col items-center justify-center p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-${color}-500/50 transition-all group`}
    >
        <div className={`p-4 rounded-full bg-slate-700/50 mb-4 group-hover:bg-${color}-500/20 transition-colors`}>
            <Icon className={`w-8 h-8 text-${color}-400 group-hover:text-${color}-300 transition-colors`} />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{platform}</h3>
        <p className="text-slate-400 text-sm">View Profile</p>
    </motion.a>
);

const CodingProfiles = () => {
    const profiles = [
        {
            platform: "LeetCode",
            link: "#", // Add actual link if available
            icon: Code,
            color: "yellow"
        },
        {
            platform: "GeeksforGeeks",
            link: "#", // Add actual link if available
            icon: Terminal,
            color: "green"
        },
        {
            platform: "GitHub",
            link: "https://github.com/abhishek14311431",
            icon: Cpu,
            color: "slate" // specific color handling might be needed if dynamic class not working perfectly with tailwind
        }
    ];

    return (
        <section className="py-20 bg-slate-950">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Coding Profiles</h2>
                    <p className="text-slate-400">Track my problem-solving journey across various platforms.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {profiles.map((profile, index) => (
                        <div key={profile.platform} className="relative"> {/* Wrapper to handle dynamic classes safely if needed, here simplified */}
                            <ProfileCard
                                platform={profile.platform}
                                link={profile.link}
                                icon={profile.icon}
                                color={profile.color}
                                delay={index * 0.1}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CodingProfiles;
