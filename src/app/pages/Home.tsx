import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { FloatingAvatar } from "../components/FloatingAvatar";
import { FloatingIconsBackground } from "../components/FloatingIconsBackground";
import { NetworkBackground } from "../components/NetworkBackground";
import { DeveloperGuide } from "../components/DeveloperGuide";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Skills } from "../components/Skills";
import { Projects } from "../components/Projects";
import { Experience } from "../components/Experience";
import { Education } from "../components/Education";
import { Certificates } from "../components/Certificates";
import { Resume } from "../components/Resume";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-blue-500/30">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-600/10 blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/10 blur-[150px]"
        />
        <motion.div
          animate={{
            y: [0, -100, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] left-[50%] w-[30vw] h-[30vw] rounded-full bg-teal-500/5 blur-[100px]"
        />
      </div>

      <NetworkBackground />
      <FloatingIconsBackground />
      <Navbar />
      <FloatingAvatar />
      <DeveloperGuide />

      <main className="relative z-10 flex flex-col items-center">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
