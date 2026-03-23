import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const AVATARS = {
  default: "https://images.unsplash.com/photo-1772371272152-d1806d4351e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGF2YXRhciUyMGNoYXJhY3RlciUyMGJveSUyMG1vZGVybnxlbnwxfHx8fDE3NzM2Nzk5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  typing: "https://images.unsplash.com/photo-1770278856325-e313d121ea16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGF2YXRhciUyMGRldmVsb3BlciUyMGxhcHRvcHxlbnwxfHx8fDE3NzM2ODAyMDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  pointing: "https://images.unsplash.com/photo-1630505330379-bf368a157fef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGNoYXJhY3RlciUyMHBvaW50aW5nfGVufDF8fHx8MTc3MzY4MDIwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  standing: "https://images.unsplash.com/photo-1765606290905-b9d377ea4d5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGNoYXJhY3RlciUyMHN0YW5kaW5nfGVufDF8fHx8MTc3MzY4MDIxMHww&ixlib=rb-4.1.0&q=80&w=1080"
};

const POSITIONS = {
  hero: { top: "50%", left: "75%", scale: 1, rotate: -5, image: AVATARS.default },
  about: { top: "40%", left: "85%", scale: 0.7, rotate: 5, image: AVATARS.default },
  skills: { top: "70%", left: "15%", scale: 0.85, rotate: -10, image: AVATARS.typing },
  projects: { top: "40%", left: "85%", scale: 0.85, rotate: 10, image: AVATARS.pointing },
  experience: { top: "60%", left: "15%", scale: 0.7, rotate: -5, image: AVATARS.standing },
  education: { top: "50%", left: "85%", scale: 0.7, rotate: 5, image: AVATARS.default },
  certificates: { top: "30%", left: "15%", scale: 0.7, rotate: -5, image: AVATARS.default },
  resume: { top: "50%", left: "85%", scale: 0.8, rotate: 5, image: AVATARS.typing },
  contact: { top: "40%", left: "85%", scale: 0.9, rotate: 0, image: AVATARS.standing },
};

export function FloatingAvatar() {
  const [activeSection, setActiveSection] = useState("hero");
  
  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.keys(POSITIONS);
      let current = "hero";
      let minDistance = Infinity;

      const viewportCenter = window.innerHeight / 2;

      sections.forEach(sec => {
        const element = document.getElementById(sec);
        if (element) {
          const rect = element.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          const distance = Math.abs(sectionCenter - viewportCenter);
          
          if (distance < minDistance) {
            minDistance = distance;
            current = sec;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const config = POSITIONS[activeSection as keyof typeof POSITIONS] || POSITIONS.hero;

  return (
    <motion.div
      className="fixed z-50 pointer-events-none hidden lg:flex perspective-1000"
      initial={false}
      animate={{
        top: config.top,
        left: config.left,
        x: "-50%",
        y: "-50%",
        scale: config.scale,
        rotate: config.rotate,
      }}
      transition={{ type: "spring", stiffness: 45, damping: 20, mass: 1 }}
    >
      <div className="relative w-[300px] h-[300px] rounded-full glass-card p-4 shadow-[0_0_40px_rgba(59,130,246,0.3)] flex items-center justify-center overflow-visible">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-2xl -z-10" />
        
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotateX: [0, 5, 0],
            rotateY: [0, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full rounded-full overflow-hidden border-4 border-slate-800/50 shadow-inner relative bg-slate-900"
        >
          <AnimatePresence>
            <motion.img
              key={config.image}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              src={config.image}
              alt={`Avatar for ${activeSection}`}
              className="absolute inset-0 w-full h-full object-cover object-center scale-110"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
        </motion.div>
        
        {/* Render badges if it's the hero section */}
        <AnimatePresence>
          {activeSection === "hero" && (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, 10, 0] }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ 
                  opacity: { duration: 0.3 }, 
                  scale: { duration: 0.3 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 } 
                }}
                className="absolute -top-4 -right-4 glass px-4 py-2 rounded-lg border border-purple-500/30 text-xs font-semibold text-purple-300 flex items-center gap-2"
              >
                <span>React</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ 
                  opacity: { duration: 0.3 }, 
                  scale: { duration: 0.3 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 } 
                }}
                className="absolute -bottom-6 -left-4 glass px-4 py-2 rounded-lg border border-blue-500/30 text-xs font-semibold text-blue-300 flex items-center gap-2"
              >
                <span>UI/UX</span>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
