"use client";

import { motion } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 min-h-screen border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-zinc-500 max-w-2xl font-light">
            Selected case studies demonstrating applied AI, end-to-end architectures, and data science methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {userData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative flex flex-col h-full bg-zinc-900/50 rounded-3xl border border-white/10 overflow-hidden hover:border-white/30 transition-colors"
            >
              <div className="p-8 flex-1 flex flex-col">
                <div className="text-sm font-mono text-zinc-500 mb-4">{project.association}</div>
                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-zinc-300 transition-colors">
                  {project.name}
                </h3>
                <p className="text-zinc-400 font-light leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 bg-black/50 border border-white/5 text-zinc-300 text-xs rounded-full font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
