"use client";

import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import { GraduationCap } from "lucide-react";
import { OrbitalBadge, SpaceCard, SpaceConstellation } from "./SpaceCard";

const Education = () => {
  return (
    <Section className="py-20">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300">
        Education
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {portfolioData.education.map((edu, index) => (
          <SpaceCard
            key={index}
            whileHover={{ scale: 1.02 }}
            className="p-6 md:p-8"
          >
            <SpaceConstellation className="-right-8 top-3 h-28 w-40 opacity-50" />
            <OrbitalBadge className="-bottom-14 -right-10 opacity-50" />
            <div className="relative flex items-start gap-4">
              <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-300">
                <GraduationCap size={32} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white mb-2">
                  {edu.institution}
                </h3>
                <p className="text-cyan-200 font-bold mb-1 text-lg">
                  {edu.degree}
                </p>
                <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
                  <span className="text-base">{edu.period}</span>
                  {/* {edu.gpa && <span className="px-3 py-1 bg-purple-500/10 rounded-full border border-purple-500/20 text-xl">GPA: {edu.gpa}</span>} */}
                </div>
              </div>
            </div>
          </SpaceCard>
        ))}
      </div>
    </Section>
  );
};

export default Education;
