import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const Footer = () => {
    return (
        <footer className="bg-neutral-900 text-white py-8">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                    <p className="text-sm font-light">© {new Date().getFullYear()} Akash. All rights reserved.</p>
                </div>
                <div className="flex space-x-6">
                    <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
                        <Github size={20} />
                    </a>
                    <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${profile.social.email}`} className="hover:text-gray-400 transition-colors">
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
