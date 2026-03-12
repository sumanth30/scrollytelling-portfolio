"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import React, { useState, useEffect } from "react";
import { skillsNodes, skillsConnections, categoryMeta, SkillNode } from "@/lib/skills-data";
import { cn } from "@/lib/utils";

export default function SkillsUniverse() {
  const [hoveredNode, setHoveredNode] = useState<SkillNode | null>(null);
  const [mounted, setMounted] = useState(false);

  // Mouse parallax setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for smooth parallax
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleMouseMove(e: React.MouseEvent) {
    // Parallax range: -20px to 20px
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = e.clientX - rect.left - rect.width / 2;
    const yPos = e.clientY - rect.top - rect.height / 2;
    mouseX.set(xPos * 0.05);
    mouseY.set(yPos * 0.05);
  }

  // Prevent SSR hydration mismatch for absolute positioning percentages
  if (!mounted) return <div className="min-h-[120vh] bg-[#0a0a0a]" />;

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative z-20 bg-[#0a0a0a] min-h-[120vh] border-t border-white/5 overflow-hidden flex flex-col items-center pt-32"
    >
      {/* Absolute Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative z-30 text-center mb-16 px-4"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-md">
          Living Skills Universe.
        </h2>
        <p className="mt-6 text-xl text-zinc-400 font-light max-w-2xl mx-auto">
          An interactive constellation mapping the ecosystem of my engineering toolkit.
        </p>
      </motion.div>

      {/* Interactive Constellation Field */}
      <motion.div 
        style={{ x: springX, y: springY }}
        className="relative w-full max-w-7xl flex-1 mx-auto min-h-[800px] z-20"
      >
        {/* Connection Lines via SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-0">
          {skillsConnections.map((conn, idx) => {
            const source = skillsNodes.find(n => n.id === conn.source);
            const target = skillsNodes.find(n => n.id === conn.target);
            if (!source || !target) return null;

            // Is this connection active via hover?
            const isHoveredLine = hoveredNode?.id === source.id || hoveredNode?.id === target.id;

            return (
              <motion.line
                key={idx}
                x1={`${source.x}%`}
                y1={`${source.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke={isHoveredLine ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.05)"}
                strokeWidth={isHoveredLine ? 2 : 1}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: idx * 0.02, ease: "easeInOut" }}
                className={cn("transition-all duration-300", isHoveredLine && "filter drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]")}
              />
            );
          })}
        </svg>

        {/* Constellation Nodes */}
        {skillsNodes.map((node, idx) => {
          const isHovered = hoveredNode?.id === node.id;
          const meta = categoryMeta[node.category];
          
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: idx * 0.05, 
                type: "spring", 
                stiffness: 260, 
                damping: 20 
              }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onMouseEnter={() => setHoveredNode(node)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Continuous Float Animation */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative cursor-pointer"
              >
                {/* Glow Backdrop */}
                <div className={cn(
                  "absolute inset-0 rounded-full blur-md opacity-0 transition-opacity duration-300 bg-gradient-to-br",
                  meta.color,
                  isHovered && "opacity-100 blur-xl scale-150"
                )} />

                {/* The Pill Content */}
                <motion.div 
                  whileHover={{ scale: 1.15 }}
                  className={cn(
                    "relative px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium border backdrop-blur-md transition-all duration-300",
                    isHovered 
                      ? "bg-white/10 text-white border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                      : "bg-black/40 text-zinc-300 border-white/10 hover:border-white/30"
                  )}
                >
                  {node.label}
                </motion.div>
                
                {/* Detail Panel Popup via absolute positioning. Appears only on hover */}
                {isHovered && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-4 rounded-xl bg-black/80 backdrop-blur-xl border border-white/20 shadow-2xl z-50 overflow-hidden pointer-events-none"
                  >
                     <div className={cn("absolute top-0 left-0 w-full h-1 bg-gradient-to-r", meta.color)} />
                     <h4 className="text-white font-semibold flex items-center gap-2 mb-1">
                       <span className={cn("w-2 h-2 rounded-full bg-gradient-to-br", meta.color)} />
                       {node.label}
                     </h4>
                     <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3">
                       {meta.title}
                     </p>
                     
                     {node.description && (
                       <p className="text-sm text-zinc-300 font-light mb-3">
                         {node.description}
                       </p>
                     )}

                     {node.relatedProject && (
                       <div className="pt-3 border-t border-white/10">
                         <p className="text-xs text-zinc-500 mb-1">Applied In:</p>
                         <p className="text-xs font-medium text-white">{node.relatedProject}</p>
                       </div>
                     )}
                  </motion.div>
                )}

              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
