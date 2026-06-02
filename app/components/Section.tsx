"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface SectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const Section = ({ children, className, delay = 0 }: SectionProps) => {
  return (
    <motion.section
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={twMerge(
        "py-10 md:py-20 px-6 md:px-16 max-w-[1700px] mx-auto w-full",
        className,
      )}
    >
      {children}
    </motion.section>
  );
};

export default Section;
