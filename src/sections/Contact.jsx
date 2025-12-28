import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';
import { profile } from '../data/profile';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-neutral-50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl font-bold text-neutral-900 mb-6">Get In Touch</h2>
                    <p className="text-xl text-neutral-600 mb-12 max-w-2xl mx-auto">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                    </p>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-6">
                        <a
                            href={`mailto:${profile.social.email}`}
                            className="group bg-neutral-900 text-white px-8 py-4 rounded-lg font-medium hover:bg-neutral-800 transition-all flex items-center gap-3"
                        >
                            <Mail className="group-hover:scale-110 transition-transform" />
                            Say Hello
                        </a>

                        <div className="flex gap-4">
                            <a
                                href={profile.social.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-neutral-700 px-6 py-4 rounded-lg font-medium border border-neutral-200 hover:border-neutral-900 hover:text-neutral-900 transition-all flex items-center gap-3"
                            >
                                <Linkedin size={20} />
                                LinkedIn
                            </a>
                            <a
                                href={profile.social.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-neutral-700 px-6 py-4 rounded-lg font-medium border border-neutral-200 hover:border-neutral-900 hover:text-neutral-900 transition-all flex items-center gap-3"
                            >
                                <Github size={20} />
                                GitHub
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
