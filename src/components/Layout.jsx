import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useScroll, useSpring, useTransform } from 'framer-motion';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const location = useLocation();

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Skills', path: '/skills' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-cyan-500/30 flex flex-col relative overflow-hidden">
            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 origin-left z-[100]"
                style={{ scaleX }}
            />

            {/* Anti-Gravity Background Elements */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div
                    animate={{
                        x: mousePosition.x * 0.05,
                        y: mousePosition.y * 0.05,
                    }}
                    className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] mix-blend-screen"
                />
                <motion.div
                    animate={{
                        x: -mousePosition.x * 0.03,
                        y: -mousePosition.y * 0.03,
                    }}
                    className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px] mix-blend-screen"
                />
            </div>

            {/* Navigation */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <NavLink to="/" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent hover:scale-105 transition-transform">
                        Abhishek S
                    </NavLink>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link, i) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * i }}
                            >
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) => `
                    text-lg font-medium transition-colors relative group
                    ${isActive ? 'text-cyan-400' : 'text-slate-300 hover:text-cyan-400'}
                  `}
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                                </NavLink>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-slate-100 p-2 hover:bg-slate-800 rounded-lg transition-colors border border-slate-700"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="md:hidden bg-slate-900 border-l border-slate-800 h-screen fixed right-0 top-0 w-full md:w-72 shadow-2xl z-50"
                        >
                            <div className="flex justify-end p-6">
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2 border border-slate-700 rounded-lg">
                                    <X size={28} />
                                </button>
                            </div>
                            <div className="flex flex-col p-8 space-y-6 pt-12">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * i }}
                                    >
                                        <NavLink
                                            key={link.name}
                                            to={link.path}
                                            className={({ isActive }) => `
                                            text-4xl font-bold block py-2 border-b border-slate-800/50
                                            ${isActive ? 'text-cyan-400' : 'text-slate-300'}
                                            `}
                                        >
                                            {link.name}
                                        </NavLink>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            <main className="flex-grow pt-20 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 30, scale: 0.98, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -30, scale: 1.02, filter: "blur(10px)" }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1] // Custom quintic easing
                        }}
                        className="h-full"
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Footer */}
            <footer className="bg-slate-950 py-8 border-t border-slate-800 mt-auto">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-base mb-4 md:mb-0">
                        © {new Date().getFullYear()} Abhishek S. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <a href="https://github.com/abhishek14311431" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors p-2">
                            <Github size={24} />
                        </a>
                        <a href="https://linkedin.com/in/abhishek18" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors p-2">
                            <Linkedin size={24} />
                        </a>
                        <NavLink to="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors p-2">
                            <Mail size={24} />
                        </NavLink>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
