import { motion } from "motion/react";
import { Download, ChevronRight } from "lucide-react";
import { HeroWorkspace } from "./HeroWorkspace";

export function Hero() {
  return (
    <section id="hero" className="w-full min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="px-4 py-2 rounded-full glass mb-6 inline-flex items-center space-x-2 border border-blue-500/30"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-blue-200">Available for Opportunities</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-slate-100 leading-tight">
            Hi, I'm <br className="hidden md:block" />
            <span className="text-gradient">Muthazhagan</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-slate-400 mb-6">
            Software Developer & <br className="md:hidden" />UI/UX Designer
          </h2>

          <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
            I craft modern digital experiences, blending clean code with stunning design. Computer Science Engineering student passionate about Artificial Intelligence and solving real-world problems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#projects" className="group relative px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 overflow-hidden glow-primary">
              <span className="relative z-10">View Projects</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </a>

            <a href="/Muthazhagan_M resume.pdf" download="Muthazhagan-Resume.pdf" className="group px-8 py-4 glass hover:bg-slate-800/50 text-slate-200 rounded-xl font-medium transition-all duration-300 flex items-center justify-center space-x-2 border border-slate-700 hover:border-blue-500/50">
              <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>

        {/* 3D Developer Workspace */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="order-1 lg:order-2 flex justify-center items-center relative z-10 w-full"
        >
          <HeroWorkspace />
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-xs text-slate-500 uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
}
