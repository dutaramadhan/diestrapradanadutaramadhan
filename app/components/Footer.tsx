"use client";

import { useState } from "react";
import { Check, Github, Linkedin, Mail, Phone } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const Footer = () => {
  const { personalInfo } = portfolioData;
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-black/30 py-10 backdrop-blur-sm md:py-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
              Contact
            </span>
            <h2 className="footer-title-gradient text-3xl font-bold md:text-5xl">
              Let&apos;s build something useful
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              I&apos;m always open to discussing product design work or
              partnership opportunities.
            </p>

            <div className="mt-8 flex flex-col gap-4 text-gray-300">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 text-base transition-colors hover:text-white"
                >
                  <Mail size={20} className="text-cyan-300" />
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all hover:border-cyan-300/40 hover:bg-cyan-300/10"
                >
                  {copied ? <Check size={16} /> : <Mail size={16} />}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>
              <a
                href={`https://wa.me/${personalInfo.phone.replace(/^0/, "62")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-base transition-colors hover:text-white"
              >
                <Phone size={20} className="text-emerald-300" />
                {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gray-400">
              Find me on
            </p>
            <div className="flex gap-4">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/50 hover:bg-white/10"
                aria-label="LinkedIn"
              >
                <Linkedin
                  size={24}
                  className="text-gray-400 transition-colors group-hover:text-blue-300"
                />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/50 hover:bg-white/10"
                aria-label="GitHub"
              >
                <Github
                  size={24}
                  className="text-gray-400 transition-colors group-hover:text-violet-300"
                />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="group rounded-lg border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
                aria-label="Email"
              >
                <Mail
                  size={24}
                  className="text-gray-400 transition-colors group-hover:text-cyan-300"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center md:flex-row md:text-left">
          <p className="text-sm text-gray-500">
            © {currentYear} {personalInfo.name}.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a
              className="transition-colors hover:text-white"
              href={personalInfo.linkedin}
            >
              LinkedIn
            </a>
            <a
              className="transition-colors hover:text-white"
              href={personalInfo.github}
            >
              GitHub
            </a>
            <a
              className="transition-colors hover:text-white"
              href={`mailto:${personalInfo.email}`}
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
