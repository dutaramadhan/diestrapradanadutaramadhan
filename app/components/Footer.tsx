"use client";

import { portfolioData } from '../data/portfolio';
import { Mail, Linkedin, Phone } from 'lucide-react';

const Footer = () => {
  const { personalInfo } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-10 md:py-20 border-t border-white/10 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-500">
              Let's Work Together
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-lg">
              I'm always open to discussing product design work or partnership opportunities.
            </p>
            
            <div className="flex flex-col gap-4 text-gray-300">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 hover:text-white transition-colors text-base">
                <Mail size={20} className="text-purple-500" />
                {personalInfo.email}
              </a>
              <a href={`https://wa.me/${personalInfo.phone.replace(/^0/, '62')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors text-base">
                <Phone size={20} className="text-purple-500" />
                {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
             <div className="flex gap-4">
                <a 
                  href={personalInfo.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-blue-500/50 hover:scale-110 transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={24} className="text-gray-400 group-hover:text-blue-400 transition-colors" />
                </a>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="p-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-purple-500/50 hover:scale-110 transition-all duration-300 group"
                  aria-label="Email"
                >
                  <Mail size={24} className="text-gray-400 group-hover:text-purple-400 transition-colors" />
                </a>
             </div>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-gray-500 text-sm">
              © {currentYear} {personalInfo.name}.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
                <a href={personalInfo.linkedin}>LinkedIn</a>
                <a href={`mailto:${personalInfo.email}`}>Email</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
