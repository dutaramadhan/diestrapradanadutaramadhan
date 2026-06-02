"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Cpu,
  Network,
  Search,
  Sparkles,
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

const projectIcons = [Network, Bot, Cpu, Search];

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeWork = portfolioData.featuredWork[activeIndex];
  const ActiveIcon = projectIcons[activeIndex] ?? Sparkles;

  return (
    <Section className="py-20">
      <div className="mb-12 flex flex-col items-center text-center">
        <span className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
          Featured Work
        </span>
        <h2 className="bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
          Projects with production-minded details
        </h2>
        <p className="mt-4 max-w-3xl text-base text-[var(--text-secondary)]">
          A curated view of backend, AI, and machine learning work based on real
          experience highlights.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-3">
          {portfolioData.featuredWork.map((work, index) => {
            const Icon = projectIcons[index] ?? Sparkles;
            const isActive = index === activeIndex;

            return (
              <SpaceButton
                key={work.title}
                active={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                whileHover={{ x: 8 }}
                className={clsx(
                  "group p-5 text-left transition-all duration-300",
                  isActive
                    ? "shadow-[0_18px_50px_rgba(34,211,238,0.16)]"
                    : "hover:border-white/20",
                )}
              >
                <OrbitalBadge className="-right-12 -top-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <span
                      className={clsx(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isActive
                          ? "border-cyan-300/50 bg-cyan-300/20 text-cyan-100"
                          : "border-white/10 bg-white/5 text-gray-300 group-hover:text-white",
                      )}
                    >
                      <Icon size={22} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
                        {work.type}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-white">
                        {work.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className={clsx(
                      "mt-1 transition-transform",
                      isActive
                        ? "translate-x-1 -translate-y-1 text-cyan-200"
                        : "text-gray-500 group-hover:text-white",
                    )}
                  />
                </div>
              </SpaceButton>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <SpaceCard
            key={activeWork.title}
            active
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            className="p-6 md:p-8"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400" />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
            <div className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-violet-400/15 blur-3xl" />
            <SpaceConstellation className="right-4 top-8 h-36 w-48 opacity-70" />
            <OrbitalBadge className="-right-10 bottom-8 opacity-60" />

            <div className="relative">
              <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-cyan-200/30 bg-cyan-200/15 text-cyan-100">
                    <ActiveIcon size={28} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
                      {activeWork.type}
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold text-white md:text-3xl">
                      {activeWork.title}
                    </h3>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-100">
                  Case highlight
                </span>
              </div>

              <p className="text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
                {activeWork.summary}
              </p>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-200">
                  Core Impact
                </p>
                <p className="text-base leading-relaxed text-gray-300">
                  {activeWork.impact}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeWork.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </SpaceCard>
        </AnimatePresence>
      </div>
    </Section>
  );
};

export default Projects;
