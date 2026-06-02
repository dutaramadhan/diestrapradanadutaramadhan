"use client";

import type { ElementType } from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  CheckCircle2,
  CircleDot,
  Code,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { clsx } from "clsx";
import {
  SiAmazonwebservices,
  SiCplusplus,
  SiCss3,
  SiDart,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGo,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiStreamlit,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import {
  OrbitalBadge,
  SpaceButton,
  SpaceCard,
  SpaceConstellation,
} from "./SpaceCard";

const skillIcons: Record<string, ElementType> = {
  Python: SiPython,
  "C++": SiCplusplus,
  "C#": SiDotnet,
  JavaScript: SiJavascript,
  Typescript: SiTypescript,
  HTML: SiHtml5,
  CSS: SiCss3,
  Dart: SiDart,
  SQL: SiPostgresql,
  Go: SiGo,
  NodeJS: SiNodedotjs,
  ReactJS: SiReact,
  NextJS: SiNextdotjs,
  ExpressJS: SiExpress,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  Streamlit: SiStreamlit,
  "Tailwind CSS": SiTailwindcss,
  TensorFlow: SiTensorflow,
  Flutter: SiFlutter,
  ".NET": SiDotnet,
  "Hugging Face": SiHuggingface,
  Docker: SiDocker,
  AWS: SiAmazonwebservices,
  Git: SiGit,
  Figma: SiFigma,
};

const Skills = () => {
  const categories = [
    {
      name: "Languages",
      label: "Code Core",
      icon: Code,
      skills: portfolioData.skills.programming,
      summary:
        "Programming languages used to build backend logic, data workflows, and interactive web interfaces.",
    },
    {
      name: "Frameworks & Libraries",
      label: "Build Layer",
      icon: Layers,
      skills: portfolioData.skills.frameworks,
      summary:
        "Frameworks and libraries for shipping polished interfaces, APIs, AI features, and production-ready tools.",
    },
    {
      name: "Tools & Platforms",
      label: "Mission Tools",
      icon: Terminal,
      skills: portfolioData.skills.tools,
      summary:
        "Platforms and delivery tools that support collaboration, deployment, design handoff, and cloud readiness.",
    },
    {
      name: "Soft Skills",
      label: "Crew Signal",
      icon: Brain,
      skills: portfolioData.skills.softSkills,
      summary:
        "Human skills that keep project direction clear, teamwork steady, and knowledge transfer practical.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = categories[activeIndex];
  const ActiveCategoryIcon = activeCategory.icon;

  return (
    <Section className="py-20">
      <div className="mb-12 text-center">
        {/* <span className="mb-3 inline-flex rounded-full border border-violet-300/30 bg-violet-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">
          Hover Stack
        </span> */}
        <h2 className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
          Skills
        </h2>
        {/* <p className="mx-auto mt-4 max-w-3xl text-base text-[var(--text-secondary)]">
          Hover a skill section to reveal the items inside that category.
        </p> */}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative grid self-start gap-3">
          <div className="absolute bottom-5 left-6 top-5 hidden w-px bg-gradient-to-b from-cyan-300/0 via-cyan-300/40 to-violet-300/0 md:block" />
          {categories.map((category, index) => {
            const Icon = category.icon;
            const isActive = activeIndex === index;

            return (
              <SpaceButton
                key={category.name}
                active={isActive}
                onClick={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                whileHover={{ x: 8 }}
                className={clsx(
                  "group p-5 text-left transition-all duration-300 md:pl-16",
                  isActive
                    ? "shadow-[0_18px_45px_rgba(139,92,246,0.16)]"
                    : "hover:border-white/20",
                )}
              >
                <span
                  className={clsx(
                    "absolute left-4 top-5 hidden h-4 w-4 items-center justify-center rounded-full border md:flex",
                    isActive
                      ? "border-cyan-200 bg-cyan-300 text-cyan-950"
                      : "border-white/20 bg-black/40 text-gray-400",
                  )}
                >
                  <CircleDot size={12} />
                </span>
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span
                      className={clsx(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isActive
                          ? "border-cyan-200/40 bg-cyan-200/15 text-cyan-100"
                          : "border-white/10 bg-white/5 text-gray-300 group-hover:text-white",
                      )}
                    >
                      <Icon size={24} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">
                        {category.label}
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold text-white transition-colors group-hover:text-cyan-100">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-semibold text-gray-300">
                    {category.skills.length}
                  </span>
                </div>
              </SpaceButton>
            );
          })}
        </div>

        <SpaceCard active className="h-fit min-h-[560px] self-start p-6 md:p-8">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-violet-400/15 blur-3xl" />
          <SpaceConstellation className="-right-4 top-6 h-40 w-56 opacity-60" />
          <OrbitalBadge className="-bottom-12 -right-8 opacity-60" />

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-8 flex min-h-24 flex-col justify-between gap-5 md:flex-row md:items-start">
                  <div className="flex gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-cyan-200/30 bg-cyan-200/15 text-cyan-100">
                      <ActiveCategoryIcon size={30} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">
                        Selected Skill Section
                      </p>
                      <h3 className="mt-2 text-2xl font-extrabold text-white md:text-3xl">
                        {activeCategory.name}
                      </h3>
                    </div>
                  </div>
                  {/* <span className="w-fit rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-100">
                    Hover section
                  </span> */}
                </div>

                <p className="min-h-16 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                  {activeCategory.summary}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                  {activeCategory.skills.map((skill, index) => {
                    const Icon = skillIcons[skill] ?? Sparkles;

                    return (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.025 }}
                        whileHover={{ y: -5, scale: 1.03 }}
                        className="group relative min-h-28 overflow-hidden rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:border-cyan-200/30 hover:bg-white/10"
                      >
                        <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-cyan-300/10 blur-2xl transition-opacity group-hover:opacity-100" />
                        <div className="relative flex h-full flex-col justify-between">
                          <Icon
                            size={28}
                            className="text-gray-300 transition-colors group-hover:text-cyan-100"
                          />
                          <div>
                            <p className="text-base font-bold text-white">
                              {skill}
                            </p>
                            {/* <p className="mt-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                              <CheckCircle2
                                size={13}
                                className="text-emerald-300"
                              />
                              Available
                            </p> */}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpaceCard>
      </div>
    </Section>
  );
};

export default Skills;
