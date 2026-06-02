"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";

type SpaceCardProps = HTMLMotionProps<"div"> & {
  active?: boolean;
  children: ReactNode;
};

type SpaceButtonProps = HTMLMotionProps<"button"> & {
  active?: boolean;
  children: ReactNode;
};

const moveSpotlight = (event: PointerEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--spotlight-x",
    `${event.clientX - rect.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--spotlight-y",
    `${event.clientY - rect.top}px`,
  );
};

const spaceCardClassName = (className?: string, active?: boolean) =>
  clsx("space-card", active && "space-card-active", className);

export const SpaceCard = ({
  active,
  children,
  className,
  ...props
}: SpaceCardProps) => (
  <motion.div
    {...props}
    onPointerMove={moveSpotlight}
    className={spaceCardClassName(className, active)}
  >
    <div className="space-card-grid" />
    <div className="space-card-comet" />
    {children}
  </motion.div>
);

export const SpaceButton = ({
  active,
  children,
  className,
  type = "button",
  ...props
}: SpaceButtonProps) => (
  <motion.button
    {...props}
    type={type}
    onPointerMove={moveSpotlight}
    className={spaceCardClassName(className, active)}
  >
    <div className="space-card-grid" />
    <div className="space-card-comet" />
    {children}
  </motion.button>
);

export const SpaceConstellation = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 160"
    className={clsx("pointer-events-none absolute text-cyan-200/30", className)}
  >
    <path
      d="M24 118 L58 78 L98 94 L136 38 L184 60"
      fill="none"
      stroke="currentColor"
      strokeDasharray="4 9"
      strokeWidth="1.4"
    />
    <path
      d="M52 126 L92 118 L128 136 L170 104"
      fill="none"
      stroke="currentColor"
      strokeDasharray="3 8"
      strokeWidth="1"
    />
    {[24, 58, 98, 136, 184, 52, 92, 128, 170].map((x, index) => {
      const y = [118, 78, 94, 38, 60, 126, 118, 136, 104][index];
      return (
        <motion.circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={index % 3 === 0 ? 3.5 : 2.5}
          fill="currentColor"
          animate={{ opacity: [0.35, 1, 0.35], scale: [1, 1.35, 1] }}
          transition={{
            duration: 2.8 + index * 0.12,
            repeat: Infinity,
            delay: index * 0.18,
            ease: "easeInOut",
          }}
        />
      );
    })}
  </svg>
);

export const OrbitalBadge = ({ className }: { className?: string }) => (
  <div
    aria-hidden="true"
    className={clsx(
      "pointer-events-none absolute flex h-28 w-28 items-center justify-center rounded-full border border-cyan-200/15",
      className,
    )}
  >
    <div className="absolute inset-3 rounded-full border border-violet-200/10" />
    <motion.div
      className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.75)]"
      animate={{ rotate: 360 }}
      transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "0 60px" }}
    />
  </div>
);
