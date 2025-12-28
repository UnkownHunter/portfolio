import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Github, FileText, ArrowRight } from 'lucide-react';
import { profile } from '../data/profile';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center bg-white pt-16">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-left md:text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-xl md:text-2xl font-medium text-neutral-500 mb-4">Hello, I'm {profile.name}</h2>
                        <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 mb-6 tracking-tight">
                            {profile.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-neutral-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                            {profile.shortIntro}
                        </p>

                        <div className="flex flex-col md:flex-row gap-4 justify-center items-start md:items-center">
                            <Link
                                to="projects"
                                smooth={true}
                                duration={500}
                                className="group bg-neutral-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-neutral-800 transition-all flex items-center gap-2 cursor-pointer"
                            >
                                View Projects
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>

                            <a
                                href={profile.social.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-3 rounded-lg font-medium border border-neutral-200 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-all flex items-center gap-2"
                            >
                                <Github size={18} />
                                GitHub
                            </a>

                            <a
                                href={profile.social.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-3 rounded-lg font-medium border border-neutral-200 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900 transition-all flex items-center gap-2"
                            >
                                <FileText size={18} />
                                Resume
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
