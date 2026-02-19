"use client";

import { portfolioData } from '../data/portfolio';
import Section from './Section';
import { motion } from 'framer-motion';
import { Folder, Award } from 'lucide-react';

const Awards = () => {
  return (
    <Section className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        Honors & Awards
      </h2>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.15 } }
        }}
        className="grid md:grid-cols-1 gap-6 max-w-4xl mx-auto"
      >
        {portfolioData.honorsAndAwards?.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 }
            }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
            className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 hover:border-blue-400/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center cursor-default"
          >
            <div className="p-4 bg-yellow-500/20 rounded-full text-yellow-400 shrink-0 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Award size={32} />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{item.title}</h3>
              <p className="text-blue-300 font-medium text-base mb-2">{item.institution}</p>
              <p className="text-gray-300 leading-relaxed text-sm">{item.description}</p>
            </div>

            <div className="text-gray-400 font-mono text-base whitespace-nowrap bg-white/5 px-4 py-2 rounded-lg border border-white/5">
              {item.date}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};

export default Awards;
