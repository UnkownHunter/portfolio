import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Server, Shield, Activity } from 'lucide-react';

const Experience = () => {
    const areas = [
        {
            title: "AI Systems Engineering",
            icon: <Brain size={32} className="text-blue-600" />,
            description: "Designing and building intelligent systems that leverage state-of-the-art LLMs and machine learning models for real-world applications."
        },
        {
            title: "LLM Integration",
            icon: <Activity size={32} className="text-indigo-600" />,
            description: "Integrating Gemini, OpenAI, and other foundation models into cohesive workflows using LangChain and custom pipelines."
        },
        {
            title: "Secure Backend Development",
            icon: <Server size={32} className="text-violet-600" />,
            description: "Building robust, secure backends with FastAPI and Python, ensuring scalable and protected API endpoints."
        },
        {
            title: "Automation & Tooling",
            icon: <Shield size={32} className="text-purple-600" />,
            description: "Creating efficient automation scripts and internal tools to streamline development processes and data workflows."
        }
    ];

    return (
        <section id="experience" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">Experience & Focus</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {areas.map((area, index) => (
                            <div key={index} className="bg-neutral-50 p-6 rounded-xl border border-neutral-100 hover:border-neutral-200 transition-colors">
                                <div className="mb-4 bg-white p-3 rounded-lg inline-block border border-neutral-100 shadow-sm">
                                    {area.icon}
                                </div>
                                <h3 className="text-lg font-bold text-neutral-900 mb-3">{area.title}</h3>
                                <p className="text-neutral-600 leading-relaxed text-sm">
                                    {area.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
