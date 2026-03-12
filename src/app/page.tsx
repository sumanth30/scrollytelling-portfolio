import Head from "next/head";
import dynamic from "next/dynamic";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import SkillsUniverse from "@/components/SkillsUniverse";
import Contact from "@/components/Contact";

const ScrollyCanvas = dynamic(() => import("@/components/ScrollyCanvas"), { ssr: false });
const Overlay = dynamic(() => import("@/components/Overlay"), { ssr: false });

export default function Home() {
  return (
    <main className="relative w-full bg-[#121212] font-sans selection:bg-white/30 selection:text-white">
      <div className="relative w-full h-[500vh]">
        <ScrollyCanvas />
        <Overlay />
      </div>
      <About />
      <Experience />
      <SkillsUniverse />
      <Projects />
      <Contact />
    </main>
  );
}
