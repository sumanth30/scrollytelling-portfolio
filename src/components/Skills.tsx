"use client";

import { motion } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

type SkillCategory = keyof typeof userData.skills;

export default function Skills() {
  const categories: { key: SkillCategory; label: string }[] = [
    { key: "frontend", label: "Frontend Architecture" },
    { key: "backend", label: "Backend Engineering & APIs" },
    { key: "ai_ml", label: "Artificial Intelligence & LLMs" },
    { key: "data_infra", label: "Cloud, Data & DevOps" },
    { key: "other", label: "Design & Process Tools" },
  ];

  return (
    <section className="relative z-20 bg-zinc-950 py-32 px-8 min-h-screen border-t border-white/5 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Technical Arsenal
          </h2>
          <p className="mt-4 text-xl text-zinc-500 max-w-2xl font-light">
            A comprehensive suite of technologies used to build scalable platforms and intelligent systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-white/10 backdrop-blur-sm flex flex-col"
            >
               <h3 className="text-lg font-medium text-white mb-6 tracking-wide">
                 {cat.label}
               </h3>
               <div className="flex flex-wrap gap-3 mt-auto">
                 {userData.skills[cat.key].map((skill, sIdx) => (
                   <span 
                     key={sIdx}
                     className="px-4 py-2 rounded-full text-sm font-medium bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                   >
                     {skill}
                   </span>
                 ))}
               </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications and Languages (Minimal footer grid in this section) */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 border-t border-white/10 pt-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-medium text-white mb-6">Certifications</h3>
            <ul className="space-y-4">
              {userData.certifications.map((cert, i) => (
                <li key={i} className="text-zinc-400 font-light flex items-start gap-3">
                  <span className="text-zinc-600 mt-1">▸</span> {cert}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
             <h3 className="text-2xl font-medium text-white mb-6">Education & Languages</h3>
             <ul className="space-y-6 mb-8">
              {userData.education.map((edu, i) => (
                <li key={i}>
                  <div className="text-zinc-200 font-medium">{edu.degree}</div>
                  <div className="text-zinc-500 text-sm mt-1">{edu.institution}</div>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
               {userData.languages.map((lang, i) => (
                 <span key={i} className="px-3 py-1 rounded text-xs font-mono bg-zinc-800 text-zinc-400">
                   {lang}
                 </span>
               ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
