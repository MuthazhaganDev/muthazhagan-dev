import { motion } from "motion/react";
import { 
  Figma, 
  Palette, 
  FileCode2, 
  Code2, 
  Atom, 
  Coffee, 
  Terminal,
  Paintbrush,
  User
} from "lucide-react";

export function SkillsOrbit() {
  const innerOrbitSkills = [
    { name: "HTML", icon: <FileCode2 className="w-6 h-6 text-orange-500" />, color: "border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.4)]" },
    { name: "CSS", icon: <Paintbrush className="w-6 h-6 text-blue-500" />, color: "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.4)]" },
    { name: "JavaScript", icon: <Code2 className="w-6 h-6 text-yellow-400" />, color: "border-yellow-400/50 shadow-[0_0_15px_rgba(250,204,21,0.4)]" },
    { name: "React", icon: <Atom className="w-6 h-6 text-cyan-400" />, color: "border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.4)]" },
  ];

  const outerOrbitSkills = [
    { name: "Java", icon: <Coffee className="w-6 h-6 text-red-500" />, color: "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.4)]" },
    { name: "Python", icon: <Terminal className="w-6 h-6 text-green-400" />, color: "border-green-400/50 shadow-[0_0_15px_rgba(74,222,128,0.4)]" },
    { name: "UI/UX", icon: <Palette className="w-6 h-6 text-purple-400" />, color: "border-purple-400/50 shadow-[0_0_15px_rgba(192,132,252,0.4)]" },
    { name: "Figma", icon: <Figma className="w-6 h-6 text-pink-400" />, color: "border-pink-400/50 shadow-[0_0_15px_rgba(244,114,182,0.4)]" },
  ];

  return (
    <div className="w-full flex items-center justify-center py-12 perspective-[1200px] overflow-visible">
      <div 
        className="relative flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Tilt Container */}
        <motion.div
          animate={{ rotateX: [65, 70, 65] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative flex items-center justify-center"
        >
          {/* Central Developer Avatar */}
          <div 
            className="absolute z-10 w-24 h-24 rounded-full bg-slate-800 border-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.6)] flex items-center justify-center"
            style={{ transform: "rotateX(-65deg) translateZ(20px)" }} // Stand up and lift slightly
          >
             <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-600/20 to-purple-600/20 blur-md" />
             <User className="w-12 h-12 text-slate-200" />
             <div className="absolute -bottom-2 px-2 py-0.5 bg-blue-600 text-white text-[10px] font-bold rounded-full whitespace-nowrap">
               Developer
             </div>
          </div>

          {/* Inner Orbit */}
          <motion.div
            animate={{ rotateZ: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute w-[260px] h-[260px] rounded-full border border-blue-500/20"
          >
            {innerOrbitSkills.map((skill, i) => {
              const angle = (i / innerOrbitSkills.length) * 360;
              const radius = 130;
              const x = Math.cos(angle * Math.PI / 180) * radius;
              const y = Math.sin(angle * Math.PI / 180) * radius;
              
              return (
                <div 
                  key={skill.name}
                  className="absolute left-1/2 top-1/2"
                  style={{ 
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    transformStyle: "preserve-3d"
                  }}
                >
                  <motion.div
                    animate={{ rotateZ: -360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{ rotateX: -65 }} // Match tilt to stay upright
                    className={`w-12 h-12 rounded-full glass-card flex items-center justify-center border bg-slate-900/80 backdrop-blur-md ${skill.color}`}
                  >
                    {skill.icon}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Outer Orbit */}
          <motion.div
            animate={{ rotateZ: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute w-[420px] h-[420px] rounded-full border border-purple-500/20 border-dashed"
          >
            {outerOrbitSkills.map((skill, i) => {
              const angle = (i / outerOrbitSkills.length) * 360;
              const radius = 210;
              const x = Math.cos(angle * Math.PI / 180) * radius;
              const y = Math.sin(angle * Math.PI / 180) * radius;
              
              return (
                <div 
                  key={skill.name}
                  className="absolute left-1/2 top-1/2"
                  style={{ 
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                    transformStyle: "preserve-3d"
                  }}
                >
                  <motion.div
                    animate={{ rotateZ: 360 }} // Reverse of wrapper to stay level
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    style={{ rotateX: -65 }} // Match tilt
                    className={`w-14 h-14 rounded-full glass-card flex items-center justify-center border bg-slate-900/80 backdrop-blur-md ${skill.color}`}
                  >
                    {skill.icon}
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
          
          {/* Decorative Glow under the orbits */}
          <div className="absolute w-64 h-64 bg-blue-500/5 rounded-full blur-[50px] -z-10" />

        </motion.div>
      </div>
    </div>
  );
}
