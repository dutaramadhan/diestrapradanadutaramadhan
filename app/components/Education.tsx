"use client";

import { portfolioData } from '../data/portfolio';
import Section from './Section';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <Section className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        Education
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {portfolioData.education.map((edu, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
                <GraduationCap size={32} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white mb-2">{edu.institution}</h3>
                <p className="text-purple-300 font-bold mb-1 text-lg">{edu.degree}</p>
                <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
                  <span className="text-base">{edu.period}</span>
                  {/* {edu.gpa && <span className="px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20 text-xl">GPA: {edu.gpa}</span>} */}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Education;
