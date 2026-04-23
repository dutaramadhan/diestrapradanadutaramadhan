"use client";

import React, { useEffect, useState } from "react";

const Background = () => {
  const [stars, setStars] = useState<
    { id: number; style: React.CSSProperties }[]
  >([]);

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
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-space-black">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-space-black via-space-purple/30 to-space-black pointer-events-none" />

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
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Side Blobs to fill empty space */}
      <div className="absolute top-1/3 left-0 -translate-x-1/2 w-[600px] h-[600px] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none animate-float" />
      <div className="absolute bottom-1/3 right-0 translate-x-1/2 w-[600px] h-[600px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none animate-float-delayed" />
    </div>
  );
};

export default Background;
