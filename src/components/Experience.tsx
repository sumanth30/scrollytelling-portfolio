"use client";

import { motion } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

export default function Experience() {
  return (
    <section className="relative z-20 bg-[#121212] py-32 px-8 min-h-screen border-t border-white/5">
      <div className="max-w-4xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-16">
            Experience
          </h2>
        </motion.div>

        <div className="space-y-16">
          {userData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline dot (Mobile mainly, or left side) */}
              <div className="hidden md:block absolute left-[-41px] top-2 w-3 h-3 rounded-full bg-zinc-600 border-[3px] border-[#121212] z-10" />

              <div className="md:grid md:grid-cols-[1fr_3fr] gap-8">
                {/* Time & Meta */}
                <div className="mb-4 md:mb-0 text-sm md:text-right">
                  <div className="text-white font-medium">{exp.duration}</div>
                  <div className="text-zinc-500 mt-1">{exp.location}</div>
                  <div className="inline-block mt-3 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-mono">
                    {exp.type}
                  </div>
                </div>

                {/* Content */}
                <div className="pb-8 md:pb-16 md:border-l md:border-white/10 md:pl-12 relative">
                  {/* Subtle glowing connecting line (desktop) */}
                  <div className="hidden md:block absolute left-[-1px] top-4 w-[2px] h-full bg-gradient-to-b from-white/20 to-transparent" />
                  
                  <h3 className="text-2xl font-semibold text-white">
                    {exp.role}
                  </h3>
                  <div className="text-zinc-400 font-medium text-lg mt-1 mb-4 flex items-center gap-2">
                    <span className="w-4 h-[1px] bg-zinc-600 inline-block"/>
                    {exp.company}
                  </div>
                  <p className="text-zinc-400 font-light leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
