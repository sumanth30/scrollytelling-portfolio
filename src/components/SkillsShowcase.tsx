"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import React, { MouseEvent } from "react";

export const skillsShowcaseData = [
  {
    id: "ai",
    title: "AI / ML / Data",
    description: "Building intelligent systems",
    skills: [
      "Artificial Intelligence (AI)", "Machine Learning", "Natural Language Processing (NLP)", 
      "Retrieval-Augmented Generation (RAG)", "Fine-Tuning", "Vector Databases", 
      "Data Analysis", "Pandas", "NumPy", "Matplotlib", "Python"
    ]
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Crafting modern frontend experiences",
    skills: ["React.js", "JavaScript", "HTML5", "AngularJS"]
  },
  {
    id: "backend",
    title: "Backend / APIs",
    description: "Designing scalable backends",
    skills: ["Node.js", "Java", "Spring Boot", "REST APIs", "SQL"]
  },
  {
    id: "infra",
    title: "Cloud / Infra / Systems",
    description: "Bridging AI and production engineering",
    skills: ["AWS", "Docker", "Apache Kafka", "Git", "System Design"]
  }
];

function SkillCategoryCard({ category, index }: { category: typeof skillsShowcaseData[0], index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }} /* Custom premium easing */
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col p-8 rounded-3xl bg-zinc-900/40 border border-white/5 overflow-hidden transition-colors hover:bg-zinc-900/60"
    >
      {/* Mouse Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Category Header */}
      <div className="relative z-10 mb-8">
        <h3 className="text-2xl font-semibold text-white tracking-tight mb-2 group-hover:text-zinc-200 transition-colors">
            {category.title}
        </h3>
        <p className="text-zinc-500 text-sm font-mono tracking-wide uppercase">
            {category.description}
        </p>
      </div>
      
      {/* Floating Magnetic Pills */}
      <div className="flex flex-wrap gap-3 mt-auto relative z-10">
        {category.skills.map((skill, sIdx) => (
          <motion.span 
            key={sIdx}
            whileHover={{ scale: 1.05, y: -3 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-black/60 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/15 hover:border-white/30 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all cursor-default backdrop-blur-sm"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsShowcase() {
  return (
    <section className="relative z-20 bg-[#0a0a0a] py-32 px-8 min-h-screen border-t border-white/5 overflow-hidden">
      
      {/* Ambient Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zinc-800/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-700/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24 md:text-center"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6">
            Living Skills Universe.
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-zinc-500 max-w-3xl mx-auto font-light leading-relaxed">
            A motion-driven showcase of the technologies I use to bridge the gap between <span className="text-zinc-300 italic">pure engineering</span> and <span className="text-zinc-300 italic">intelligent systems</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillsShowcaseData.map((category, idx) => (
            <SkillCategoryCard key={category.id} category={category} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
