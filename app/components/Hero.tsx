"use client";

import { portfolioData } from "../data/portfolio";
import Section from "./Section";
import { Mail, Linkedin, Github, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import TypewriterEffect from "./TypewriterEffect";

import Image from "next/image";

const Hero = () => {
  const { personalInfo } = portfolioData;

  return (
    <Section className="flex flex-col justify-center min-h-screen pt-32 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <div className="flex flex-col items-start text-left relative w-full">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-kicker text-lg md:text-2xl font-bold flex items-center">
              HI, I&apos;M
            </span>
          </motion.h1>
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-name-line-one">DIESTRA PRADANA</span> <br />{" "}
            <span className="hero-name-line-two">DUTA RAMADHAN</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8 flex items-center gap-2"
          >
            <Rocket size={28} className="hero-rocket-icon" />
            <span className="text-xl md:text-3xl font-bold footer-title-gradient font-mono flex items-center underline underline-offset-8 ">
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

          <motion.p
            className="text-base md:text-base text-gray-200 mb-10 mr-5 text-left md:text-justify"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {personalInfo.summary}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 group"
            >
              <div className="p-2 bg-blue-500/20 rounded-full text-blue-300 group-hover:text-white transition-colors">
                <Mail size={24} />
              </div>
              <span className="text-xl font-semibold text-white">
                Contact Me
              </span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white/8 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 group"
            >
              <div className="p-2 bg-blue-500/20 rounded-full text-blue-300 group-hover:text-white transition-colors">
                <Linkedin size={24} />
              </div>
              <span className="text-xl font-semibold text-white">LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 md:px-8 md:py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 group"
            >
              <div className="p-2 bg-blue-500/20 rounded-full text-blue-300 group-hover:text-white transition-colors">
                <Github size={24} />
              </div>
              <span className="text-xl font-semibold text-white">GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* Right side - User Image */}
        <div className="hidden lg:flex relative w-full h-full min-h-[500px] items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-[400px] lg:max-w-[550px] aspect-square flex items-center justify-center"
          >
            {/* Creative Background Shape */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-float blur-md opacity-50" />

            {/* Main Image Container */}
            <div className="relative w-[500px] h-[500px] bg-white/5 backdrop-blur-sm border border-white/10 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-float overflow-hidden flex items-center justify-center group hover:scale-[1.02] transition-transform duration-500">
              {/* Decorative Ring */}
              <div className="absolute inset-0 border-2 border-white/20 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-float-delayed scale-105" />

              {/* Image */}
              <div className="w-[90%] h-[90%] rounded-[30%_70%_70%_30%/30%_30%_70%_70%] overflow-hidden bg-gray-800 flex items-center justify-center relative">
                <Image
                  src="/a.jpg"
                  alt="Diestra Pradana Duta Ramadhan"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-5 -left-5 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"
            />
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
