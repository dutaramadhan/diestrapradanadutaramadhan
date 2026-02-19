"use client";

import { portfolioData } from '../data/portfolio';
import Section from './Section';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <Section className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        Experience
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {portfolioData.experience.map((job, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white/5 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 border border-white/5"
          >
            <div className="mb-6">
              <h3 className="text-xl font-extrabold text-white group-hover:text-purple-300 transition-colors mb-2">
                {job.role}
              </h3>
              <p className="text-purple-400 font-bold text-xl">{job.company}</p>
              <p className="text-gray-500 text-base mb-6 mt-1">{job.period}</p>
            </div>
            
            <ul className="list-disc list-outside ml-6 space-y-3 text-gray-300">
              {job.description.map((desc, i) => (
                <li key={i} className="pl-2 leading-relaxed text-base">
                  {desc}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
