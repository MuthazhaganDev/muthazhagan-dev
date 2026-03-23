import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function DeveloperGuide() {
  const [activeSection, setActiveSection] = useState("hero");
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    // Initial delay before showing first message
    const initialTimer = setTimeout(() => setShowMessage(true), 2000);
    const hideTimer = setTimeout(() => setShowMessage(false), 7000);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            setShowMessage(true);
            // Auto hide message after 5 seconds
            setTimeout(() => {
              setShowMessage(false);
            }, 5000);
          }
        });
      },
      { threshold: 0.3 } // Trigger when 30% of the section is visible
    );

    const sections = [
      "hero",
      "about",
      "skills",
      "projects",
      "experience",
      "education",
      "certificates",
      "resume",
      "contact",
    ];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(hideTimer);
      observer.disconnect();
    };
  }, []);

  const getMessage = () => {
    switch (activeSection) {
      case "hero":
        return "Hi! I'm your 3D dev guide.";
      case "about":
        return "Let me tell you about Muthazhagan!";
      case "skills":
        return "Check out these awesome tech skills!";
      case "projects":
        return "Behold, the creative projects!";
      case "experience":
        return "Years of solid professional experience.";
      case "education":
        return "Here's the academic journey.";
      case "certificates":
        return "Fully certified and qualified!";
      case "resume":
        return "Need a PDF? Grab the resume here!";
      case "contact":
        return "Let's connect and build something!";
      default:
        return "Exploring the portfolio...";
    }
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] flex flex-col items-end pointer-events-none"
      initial={{ y: 150, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
    >
      <div className="relative flex flex-col items-center">
        {/* Message Bubble */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="absolute bottom-full mb-4 right-0 bg-slate-800/95 backdrop-blur-xl border border-slate-600/50 p-3 px-5 rounded-2xl rounded-br-sm shadow-[0_0_25px_rgba(59,130,246,0.25)] text-sm md:text-base text-slate-100 whitespace-nowrap z-50 pointer-events-auto cursor-pointer"
              onClick={() => setShowMessage(false)}
            >
              <p className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                {getMessage()}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Robot Character */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative w-24 h-32 flex flex-col items-center justify-start perspective-[800px] pointer-events-auto cursor-pointer"
          onClick={() => setShowMessage((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
        >
          {/* Antenna */}
          <motion.div className="w-1 h-5 bg-slate-500 relative rounded-t-full z-10">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 10px #60a5fa",
                  "0 0 20px #60a5fa",
                  "0 0 10px #60a5fa",
                ],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-2 -left-1.5 w-4 h-4 bg-blue-400 rounded-full"
            />
          </motion.div>

          {/* Head */}
          <motion.div
            animate={
              activeSection === "skills" || activeSection === "projects"
                ? { rotateX: -15, rotateY: -25 } // Looking up and left
                : activeSection === "contact"
                ? { rotateX: 10, rotateY: 0 } // Looking down slightly
                : { rotateX: 0, rotateY: -10 } // Default slightly turned
            }
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-16 h-12 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl border-2 border-slate-500/50 flex items-center justify-center shadow-2xl relative z-20"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Face Visor */}
            <div className="w-14 h-7 bg-slate-950 rounded-xl overflow-hidden flex items-center justify-center gap-2.5 shadow-inner border border-slate-800">
              {/* Eyes */}
              <motion.div
                animate={
                  activeSection === "hero"
                    ? {
                        height: [8, 2, 8],
                        transition: {
                          repeat: Infinity,
                          duration: 3,
                          times: [0, 0.05, 0.1],
                        },
                      } // Blinking
                    : activeSection === "skills" || activeSection === "projects"
                    ? { height: 14, width: 14, borderRadius: "50%" } // Surprised/Excited
                    : { height: 8, width: 8, borderRadius: "9999px" }
                }
                className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
              />
              <motion.div
                animate={
                  activeSection === "hero"
                    ? {
                        height: [8, 2, 8],
                        transition: {
                          repeat: Infinity,
                          duration: 3,
                          times: [0, 0.05, 0.1],
                        },
                      } // Blinking
                    : activeSection === "skills" || activeSection === "projects"
                    ? { height: 14, width: 14, borderRadius: "50%" } // Surprised/Excited
                    : { height: 8, width: 8, borderRadius: "9999px" }
                }
                className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]"
              />
            </div>
          </motion.div>

          {/* Neck */}
          <div className="w-5 h-2 bg-slate-700 z-10 border-x border-slate-500" />

          {/* Body Wrapper to hold body and arms */}
          <div className="relative z-20 flex justify-center">
            {/* Left Arm (User's left, pointing towards screen center) */}
            <motion.div
              className="absolute top-2 -left-3 w-3.5 h-12 bg-gradient-to-b from-slate-500 to-slate-800 rounded-full origin-top border border-slate-400/50 shadow-lg z-30"
              animate={
                activeSection === "skills" || activeSection === "projects"
                  ? { rotate: 120 } // Pointing up-left towards content
                  : { rotate: 20 }
              }
              transition={{ type: "spring", stiffness: 100 }}
            />

            {/* Right Arm */}
            <motion.div
              className="absolute top-2 -right-3 w-3.5 h-12 bg-gradient-to-b from-slate-500 to-slate-800 rounded-full origin-top border border-slate-400/50 shadow-lg z-10"
              animate={
                activeSection === "hero"
                  ? {
                      rotate: [-20, -110, -70, -110, -20],
                      transition: { repeat: Infinity, duration: 1.5 },
                    }
                  : activeSection === "contact"
                  ? { rotate: -40 }
                  : { rotate: -20 }
              }
              transition={
                activeSection !== "hero"
                  ? { type: "spring", stiffness: 100 }
                  : undefined
              }
            />

            {/* Main Body */}
            <motion.div
              animate={
                activeSection === "skills" || activeSection === "projects"
                  ? { rotateY: -15 }
                  : { rotateY: 0 }
              }
              className="w-16 h-16 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl border-2 border-slate-500/50 flex flex-col items-center py-2 shadow-xl z-20"
            >
              {/* Glowing Core / Heart */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-5 h-5 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6] mt-1 border-2 border-blue-300/50"
              />
              {/* Detail lines */}
              <div className="w-10 h-1 bg-slate-900/50 rounded-full mt-auto mb-1.5" />
              <div className="w-6 h-1 bg-slate-900/50 rounded-full mb-1" />
            </motion.div>
          </div>

          {/* Thruster Engine Glow / Shadow */}
          <motion.div
            animate={{ scale: [1, 0.8, 1], opacity: [0.6, 0.3, 0.6] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-12 h-3 bg-cyan-500/50 rounded-full blur-md absolute -bottom-2 z-0"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
