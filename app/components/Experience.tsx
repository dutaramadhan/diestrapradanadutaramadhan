"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import { clsx } from "clsx";
import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import {
  OrbitalBadge,
  SpaceButton,
  SpaceCard,
  SpaceConstellation,
} from "./SpaceCard";

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeJob = portfolioData.experience[activeIndex];

  return (
    <Section className="py-20">
      <div className="mb-12 text-center">
        <span className="mb-3 inline-flex rounded-full border border-blue-300/30 bg-blue-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-blue-200">
          Career Timeline
        </span>
        <h2 className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
          Experience
        </h2>
        {/* <p className="mx-auto mt-4 max-w-3xl text-base text-[var(--text-secondary)]">
          Click or hover through each role to see the most relevant engineering
          contributions.
        </p> */}
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative grid gap-3">
          <div className="absolute bottom-5 left-6 top-5 hidden w-px bg-gradient-to-b from-cyan-300/0 via-cyan-300/40 to-violet-300/0 md:block" />
          {portfolioData.experience.map((job, index) => {
            const isActive = activeIndex === index;

            return (
              <SpaceButton
                key={`${job.role}-${job.company}`}
                active={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                whileHover={{ x: 8 }}
                className={clsx(
                  "group p-5 text-left transition-all duration-300 md:pl-16",
                  isActive
                    ? "shadow-[0_18px_45px_rgba(59,130,246,0.16)]"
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
                <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-white transition-colors group-hover:text-cyan-100">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-base font-bold text-blue-200">
                      {job.company}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-gray-300">
                    <CalendarDays size={14} />
                    {job.period}
                  </span>
                </div>
              </SpaceButton>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <SpaceCard
            key={`${activeJob.role}-${activeJob.company}`}
            active
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="sticky top-28 h-fit p-6 md:p-8"
          >
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-400/15 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-violet-400/15 blur-3xl" />
            <SpaceConstellation className="-right-3 top-10 h-36 w-48 opacity-70" />
            <OrbitalBadge className="-bottom-12 -right-8 opacity-60" />

            <div className="relative">
              <div className="mb-8 flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-cyan-200/30 bg-cyan-200/15 text-cyan-100">
                  <BriefcaseBusiness size={26} />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">
                    Selected Role
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-white md:text-3xl">
                    {activeJob.role}
                  </h3>
                  <p className="mt-2 text-lg font-bold text-blue-200">
                    {activeJob.company}
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    {activeJob.period}
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {activeJob.description.map((desc) => (
                  <motion.li
                    key={desc}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3 text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    <CheckCircle2
                      size={20}
                      className="mt-1 shrink-0 text-emerald-300"
                    />
                    <span>{desc}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </SpaceCard>
        </AnimatePresence>
      </div>
    </Section>
  );
};

export default Experience;
