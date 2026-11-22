"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

const PARTICLE_COUNT = 30;

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const reduceMotion = useReducedMotion();

  // Generated on the client only, so server and client markup match.
  useEffect(() => {
    setParticles(
      Array.from({ length: PARTICLE_COUNT }, (_, id) => ({
        id,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
      })),
    );
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/40"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            opacity: reduceMotion ? 0.3 : undefined,
          }}
          animate={reduceMotion ? undefined : { y: [0, -100, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}
