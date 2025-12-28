import React from 'react';
import { motion } from 'framer-motion';
import { skills as skillsData } from '../data/skills';


const Skills = () => {
    const categories = [
        { key: 'programmingLanguages', label: 'Programming Languages' },
        { key: 'aiMl', label: 'AI / Machine Learning' },
        { key: 'frameworks', label: 'Frameworks / Libraries' },
        { key: 'databases', label: 'Databases' },
        { key: 'tools', label: 'Tools & Platforms' }
    ];

    return (
        <section id="skills" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Technical Skills</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {categories.map((category) => (
                            <div key={category.key} className="bg-white p-6 rounded-xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-semibold text-neutral-800 mb-4 border-b border-neutral-100 pb-2">
                                    {category.label}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillsData[category.key]?.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1 bg-neutral-50 text-neutral-700 rounded-full text-sm font-medium border border-neutral-200"
                                        >
                                            {skill}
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

export default Skills;
