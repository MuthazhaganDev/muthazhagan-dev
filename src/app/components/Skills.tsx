import { motion } from "motion/react";
import { 
  Figma, 
  Palette, 
  FileCode2, 
  Code2, 
  Atom, 
  Coffee, 
  Terminal,
  Paintbrush
} from "lucide-react";

import { SkillsOrbit } from "./SkillsOrbit";

export function Skills() {
  const skills = [
    { name: "Python", level: 60, icon: <Terminal className="w-8 h-8 text-green-400" />, color: "from-green-400 to-emerald-600", shadow: "shadow-[0_0_15px_rgba(74,222,128,0.5)]" },
    { name: "JavaScript", level: 65, icon: <Code2 className="w-8 h-8 text-yellow-400" />, color: "from-yellow-400 to-orange-500", shadow: "shadow-[0_0_15px_rgba(250,204,21,0.5)]" },
    { name: "HTML/CSS", level: 90, icon: <FileCode2 className="w-8 h-8 text-orange-500" />, color: "from-orange-500 to-red-500", shadow: "shadow-[0_0_15px_rgba(249,115,22,0.5)]" },
    { name: "UI/UX Design", level: 85, icon: <Palette className="w-8 h-8 text-purple-400" />, color: "from-purple-400 to-pink-500", shadow: "shadow-[0_0_15px_rgba(192,132,252,0.5)]" },
    { name: "Figma", level: 90, icon: <Figma className="w-8 h-8 text-pink-400" />, color: "from-pink-400 to-rose-500", shadow: "shadow-[0_0_15px_rgba(244,114,182,0.5)]" },
    { name: "Web Dev", level: 80, icon: <Atom className="w-8 h-8 text-cyan-400" />, color: "from-cyan-400 to-blue-500", shadow: "shadow-[0_0_15px_rgba(34,211,238,0.5)]" },
    { name: "Canva", level: 85, icon: <Paintbrush className="w-8 h-8 text-blue-400" />, color: "from-blue-400 to-indigo-500", shadow: "shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
    { name: "AI Tools", level: 75, icon: <Coffee className="w-8 h-8 text-red-400" />, color: "from-red-400 to-rose-600", shadow: "shadow-[0_0_15px_rgba(248,113,113,0.5)]" },
  ];

  return (
    <section id="skills" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9, z: -100 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, z: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical expertise and design proficiencies.
          </p>
        </div>

        {/* 3D Skills Orbit */}
        <div className="mb-20 hidden md:block">
          <SkillsOrbit />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card p-6 rounded-3xl relative overflow-hidden group border border-slate-700/50 hover:border-slate-600 transition-colors"
            >
              {/* Background Glow Effect */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${skill.color} opacity-10 rounded-full blur-3xl group-hover:opacity-25 transition-opacity duration-500`} />
              
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="p-3 bg-slate-800/80 rounded-2xl shadow-inner border border-slate-700/50">
                  {skill.icon}
                </div>
                <span className="text-2xl font-bold text-slate-200">{skill.level}%</span>
              </div>
              
              <h3 className="text-lg font-semibold text-slate-100 mb-4 relative z-10">{skill.name}</h3>
              
              <div className="w-full bg-slate-800/80 rounded-full h-2.5 overflow-hidden relative z-10 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 0.3 + (idx * 0.1), ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color} ${skill.shadow}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
        </motion.div>
      </div>
    </section>
  );
}
