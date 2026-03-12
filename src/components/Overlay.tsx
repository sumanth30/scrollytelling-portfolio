"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // 0 to 0.83 represents the 500vh scrolly canvas portion of the page.
  
  // Section 1: Intro
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  // Section 2: Mission Statement
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.45], [100, -100]);
  const x2 = useTransform(scrollYProgress, [0.15, 0.45], [-50, 0]);

  // Section 3: Strengths
  const opacity3 = useTransform(scrollYProgress, [0.4, 0.6, 0.75], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.4, 0.75], [100, -100]);
  const x3 = useTransform(scrollYProgress, [0.4, 0.75], [50, 0]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 w-full">
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center p-8 overflow-hidden">
        
        {/* Phase 1 - Name & Headline */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
            {userData.personal.name}.
          </h1>
          <p className="mt-6 text-xl md:text-2xl font-light text-zinc-300 drop-shadow-md">
            {userData.personal.headline}
          </p>
        </motion.div>

        {/* Phase 2 - Mission / Positioning */}
        <motion.div
          style={{ opacity: opacity2, y: y2, x: x2 }}
          className="absolute inset-y-0 left-8 md:left-24 flex flex-col justify-center text-left"
        >
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white max-w-2xl drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] leading-tight">
            I engineer <span className="text-zinc-400 italic">scalable backends</span> <br/> and intelligent AI systems.
          </h2>
          <p className="mt-8 text-lg md:text-xl text-zinc-300 max-w-lg leading-relaxed shadow-neutral-900 drop-shadow-md font-light">
            Bringing deep expertise in Java, Python, LLMs, and Cloud-Native architecture to solve complex enterprise challenges.
          </p>
        </motion.div>

        {/* Phase 3 - Key Tech / Strengths */}
        <motion.div
          style={{ opacity: opacity3, y: y3, x: x3 }}
          className="absolute inset-y-0 right-8 md:right-24 flex flex-col justify-center text-right"
        >
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white max-w-2xl ml-auto drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] leading-tight">
            Bridging the gap between <br/><span className="text-zinc-400">AI & Engineering.</span>
          </h2>
          <p className="mt-8 text-lg font-mono text-white/70 tracking-widest uppercase">
            {userData.personal.techSummary}
          </p>
        </motion.div>

      </div>
    </div>
  );
}
