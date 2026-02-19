"use client";

import { Code, Layers, Terminal, Brain } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import { motion } from "framer-motion";

const Skills = () => {
  const categories = [
    { name: "Languages", icon: Code, skills: portfolioData.skills.programming },
    { name: "Frameworks & Libraries", icon: Layers, skills: portfolioData.skills.frameworks },
    { name: "Tools & Platforms", icon: Terminal, skills: portfolioData.skills.tools },
    { name: "Soft Skills", icon: Brain, skills: portfolioData.skills.softSkills },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <Section className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto px-4">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              whileHover={{ y: -5 }}
              className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-purple-500/10 rounded-full text-purple-400 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">
                  {category.name}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    variants={itemVariants}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(168, 85, 247, 0.2)" }}
                    className="px-4 py-2 bg-purple-500/10 text-gray-300 text-base font-medium rounded-full border border-white/5 cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;
