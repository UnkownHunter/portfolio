import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-neutral-50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Featured Projects</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {projects.map((project, index) => (
                            <div key={index} className="bg-white p-8 rounded-xl border border-neutral-100 shadow-sm hover:shadow-lg transition-all flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-neutral-900">{project.title}</h3>
                                    <div className="flex gap-3">
                                        {project.links.github && (
                                            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-900 transition-colors">
                                                <Github size={20} />
                                            </a>
                                        )}
                                        {project.links.demo && project.links.demo !== '#' && (
                                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-900 transition-colors">
                                                <ExternalLink size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="flex-grow">
                                    <ul className="list-disc list-inside space-y-2 mb-6 text-neutral-600">
                                        {project.description.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-100">
                                    {project.tech.map((tech) => (
                                        <span key={tech} className="text-xs font-medium px-2 py-1 bg-neutral-100 text-neutral-600 rounded">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
