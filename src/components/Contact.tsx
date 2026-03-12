"use client";

import { motion } from "framer-motion";
import { userData } from "@/lib/linkedin-parser";

export default function Contact() {
  return (
    <footer className="relative z-20 bg-[#0a0a0a] border-t border-white/5 pt-32 pb-16 px-8 flex flex-col items-center overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_60%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl z-10"
      >
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8">
          Let&apos;s build something <br/> <span className="text-zinc-600 italic">meaningful.</span>
        </h2>
        
        <p className="text-xl text-zinc-400 font-light mb-16">
          Always open to discussing new opportunities, innovative AI solutions, and scalable systems architecture.
        </p>
        
        <a 
          href={`mailto:${userData.personal.contactEmail}`}
          className="inline-block bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:bg-zinc-200 transition-colors"
        >
          Get in Touch
        </a>
      </motion.div>

      <div className="w-full max-w-6xl mx-auto border-t border-white/10 mt-32 pt-8 flex flex-col md:flex-row justify-between items-center z-10 text-zinc-500 font-light">
        <div className="mb-4 md:mb-0">
          © {new Date().getFullYear()} {userData.personal.name}. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href={userData.personal.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href={userData.personal.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
