"use client";

import { motion } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

export default function About() {
  return (
    <section className="relative z-20 bg-zinc-950 py-32 px-8 min-h-[60vh] flex items-center border-t border-white/5">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Col - Graphic / Decor */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square w-full max-w-lg mx-auto lg:mx-0 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-950 border border-white/10 flex items-center justify-center overflow-hidden"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_60%)]" />
            <span className="text-zinc-700 font-serif italic text-9xl absolute -left-8 top-12 opacity-50">&ldquo;</span>
            <p className="text-2xl md:text-3xl font-light text-zinc-300 text-center px-12 z-10 leading-relaxed italic">
              {userData.personal.mission}
            </p>
        </motion.div>

        {/* Right Col - Bio */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
            About Me
          </h2>
          
          <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
            <p className="text-zinc-200 font-normal">
              {userData.about.bio}
            </p>
            <p>
              {userData.about.expertise}
            </p>
            <p>
              {userData.about.fullStack}
            </p>
            <p className="italic text-zinc-500 pt-4 border-t border-white/5">
              {userData.about.passion}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
