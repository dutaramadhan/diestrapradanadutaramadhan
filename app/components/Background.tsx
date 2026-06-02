"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

const Background = () => {
  const [stars, setStars] = useState<
    { id: number; style: React.CSSProperties }[]
  >([]);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const generateStars = () => {
      const newStars = [];
      for (let i = 0; i < 50; i++) {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 3 + 1}px`,
          height: `${Math.random() * 3 + 1}px`,
          animationDelay: `${Math.random() * 3}s`,
          opacity: Math.random(),
        };
        newStars.push({ id: i, style });
      }
      setStars(newStars);
    };

    generateStars();

    const syncTheme = () => {
      setTheme(
        document.documentElement.getAttribute("data-theme") === "light"
          ? "light"
          : "dark",
      );
    };

    syncTheme();

    const themeObserver = new MutationObserver(syncTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const handlePointerMove = (event: PointerEvent) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      themeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  const isLightMode = theme === "light";
  const celestialTransition =
    "transition-[opacity,filter,transform] duration-700 ease-out";

  return (
    <div className="space-background fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Overlay */}
      <div className="space-bg-gradient pointer-events-none absolute inset-0" />
      <div
        className="space-pointer-glow pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top] duration-300"
        style={{ left: `${mousePosition.x}%`, top: `${mousePosition.y}%` }}
      />
      <div className="space-bg-grid absolute inset-0" />
      <div className="space-bg-nebula pointer-events-none absolute inset-0" />

      {/* Stars */}
      {stars.map((star) => (
        <div key={star.id} className="star" style={star.style} />
      ))}

      {/* Shooting Stars (Decorative) */}
      <div
        className="shooting-star"
        style={{ top: "20%", left: "80%", animationDelay: "2s" }}
      ></div>
      <div
        className="shooting-star"
        style={{ top: "50%", left: "90%", animationDelay: "7s" }}
      ></div>
      <div
        className="shooting-star"
        style={{ top: "10%", left: "60%", animationDelay: "12s" }}
      ></div>
      <div
        className="shooting-star"
        style={{ top: "20%", left: "30%", animationDelay: "18s" }}
      ></div>

      {/* Radial Gradient for depth */}
      <div className="space-top-radial pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 rounded-full" />

      {/* Space assets */}
      <Image
        src="/planet.png"
        alt=""
        width={420}
        height={236}
        aria-hidden="true"
        className="space-planet-asset absolute right-[-3%] top-[13%] z-[1] hidden rotate-[-10deg] drop-shadow-[0_0_42px_rgba(103,232,249,0.28)] md:block animate-float"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[8%] left-[4%] z-[1] hidden h-[260px] w-[260px] md:block animate-float-delayed"
      >
        <Image
          src="/moon.png"
          alt=""
          width={240}
          height={135}
          className={`space-moon-asset absolute bottom-0 left-0 rotate-[18deg] drop-shadow-[0_0_34px_rgba(167,139,250,0.24)] ${celestialTransition} ${
            isLightMode
              ? "scale-90 opacity-0 blur-sm"
              : "scale-100 opacity-75 blur-0"
          }`}
        />
        <Image
          src="/sun.png"
          alt=""
          width={260}
          height={260}
          className={`space-sun-asset absolute bottom-0 left-0 rotate-[8deg] drop-shadow-[0_0_38px_rgba(251,191,36,0.32)] ${celestialTransition} ${
            isLightMode
              ? "scale-100 opacity-90 blur-0"
              : "scale-90 opacity-0 blur-sm"
          }`}
        />
      </div>

      {/* Side Blobs to fill empty space */}
      <div className="space-side-blob space-side-blob-left pointer-events-none absolute left-0 top-1/3 z-0 -translate-x-1/2 rounded-full animate-float" />
      <div className="space-side-blob space-side-blob-right pointer-events-none absolute bottom-1/3 right-0 z-0 translate-x-1/2 rounded-full animate-float-delayed" />
    </div>
  );
};

export default Background;
