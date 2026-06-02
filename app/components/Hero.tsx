"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
} from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import { OrbitalBadge, SpaceConstellation } from "./SpaceCard";
import TypewriterEffect from "./TypewriterEffect";

const Hero = () => {
  const { personalInfo } = portfolioData;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 18,
  });

  const handleProfileMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <Section className="flex min-h-screen flex-col justify-center pb-20 pt-32">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="relative flex min-w-0 w-full flex-col items-start text-left">
          {/* <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-sm font-semibold text-emerald-100 shadow-[0_0_28px_rgba(52,211,153,0.18)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
            </span>
            Open for backend and AI opportunities
          </motion.div> */}

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-kicker flex items-center text-lg font-bold md:text-2xl"
          >
            HI, I&apos;M
          </motion.p>

          <motion.h1
            className="mt-2 max-w-full text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-name-line-one">DIESTRA PRADANA</span>
            <br />
            <span className="hero-name-line-two">DUTA RAMADHAN</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 flex min-w-0 flex-wrap items-center gap-3"
          >
            <Rocket size={28} className="hero-rocket-icon" />
            <span className="footer-title-gradient flex min-w-0 flex-wrap items-center font-mono text-xl font-bold underline underline-offset-8 md:text-3xl">
              I&apos;m&nbsp;
              <TypewriterEffect
                words={
                  personalInfo.typingRoles || [
                    "a Backend Developer",
                    "an AI Developer",
                  ]
                }
              />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-[var(--text-secondary)]"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <MapPin size={16} className="text-cyan-300" />
              Yogyakarta, Indonesia
            </span>
            {/* <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <BadgeCheck size={16} className="text-emerald-300" />
              Backend + AI systems
            </span> */}
          </motion.div>

          <motion.p
            className="mt-7 max-w-full whitespace-pre-line break-words text-left text-base text-[var(--text-secondary)] md:max-w-3xl md:text-justify"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {personalInfo.summary}
          </motion.p>

          {/* <motion.div
            className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {heroStats.map((stat) => (
              <SpaceCard
                key={stat.label}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-4"
              >
                <SpaceConstellation className="-right-10 -top-4 h-20 w-28 opacity-40" />
                <p className="relative text-3xl font-extrabold text-white">
                  {stat.value}
                </p>
                <p className="relative mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-cyan-200">
                  {stat.label}
                </p>
                <p className="relative mt-2 text-sm leading-relaxed text-gray-400">
                  {stat.detail}
                </p>
              </SpaceCard>
            ))}
          </motion.div> */}

          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="group flex items-center gap-3 rounded-lg border border-cyan-300/40 bg-cyan-300/15 px-6 py-3 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300/25 hover:shadow-[0_18px_45px_rgba(34,211,238,0.22)] md:px-7 md:py-4"
            >
              <span className="rounded-full bg-cyan-300/20 p-2 text-cyan-100 transition-colors group-hover:text-white">
                <Mail size={22} />
              </span>
              <span className="text-base font-semibold">Contact Me</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-6 py-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/50 hover:bg-white/15 md:px-7 md:py-4"
            >
              <span className="rounded-full bg-blue-500/20 p-2 text-blue-200 transition-colors group-hover:text-white">
                <Linkedin size={22} />
              </span>
              <span className="text-base font-semibold">LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-6 py-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/50 hover:bg-white/10 md:px-7 md:py-4"
            >
              <span className="rounded-full bg-violet-500/20 p-2 text-violet-200 transition-colors group-hover:text-white">
                <Github size={22} />
              </span>
              <span className="text-base font-semibold">GitHub</span>
            </a>
          </motion.div>

          <motion.a
            href="#experience"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition-colors hover:text-white"
          >
            Explore experience
            <ArrowDown size={18} className="animate-bounce" />
          </motion.a>
        </div>

        <div className="hidden min-h-[560px] w-full items-center justify-center lg:flex">
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative flex aspect-square w-full max-w-[560px] items-center justify-center"
          >
            <div className="absolute inset-4 rounded-[28%_72%_68%_32%/30%_32%_68%_70%] bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 opacity-45 blur-2xl" />
            <div className="absolute inset-12 rounded-full border border-white/10" />
            <div className="absolute inset-2 rounded-full border border-cyan-200/10" />
            <SpaceConstellation className="-right-4 top-2 h-40 w-56 opacity-60" />
            <OrbitalBadge className="-left-5 bottom-5 opacity-70" />

            <motion.div
              onMouseMove={handleProfileMove}
              onMouseLeave={resetTilt}
              style={{ rotateX, rotateY, transformPerspective: 900 }}
              className="group relative h-[500px] w-[500px] overflow-hidden rounded-lg border border-white/15 bg-white/10 shadow-[0_30px_90px_rgba(15,23,42,0.45)] backdrop-blur-sm"
            >
              <Image
                src="/a.jpg"
                alt="Diestra Pradana Duta Ramadhan"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                {/* <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
                  <Sparkles size={16} className="text-cyan-200" />
                  Building reliable AI-backed products
                </div> */}
              </div>
            </motion.div>

            {/* {orbitItems.map((item) => (
              <motion.div
                key={item.label}
                animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4.2,
                  delay: item.delay,
                  ease: "easeInOut",
                }}
                className={`absolute ${item.className} rounded-full border border-white/15 bg-black/35 px-4 py-2 text-sm font-bold text-white shadow-[0_14px_40px_rgba(15,23,42,0.28)] backdrop-blur-md`}
              >
                {item.label}
              </motion.div>
            ))} */}
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
