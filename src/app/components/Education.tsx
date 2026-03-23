import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from "lucide-react";

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const education = [
    {
      degree: "B.E. Computer Science Engineering",
      school: "Annapoorana Engineering College, Salem",
      date: "2022 – 2026",
      status: "CGPA: 7.69",
      desc: "Developing strong foundation in programming, web development, and software engineering principles.",
      theme: "blue",
      icon: GraduationCap
    },
    {
      degree: "Higher Secondary (HSC)",
      school: "New Power Matriculation Hr Sec School, Sankarapuram",
      date: "2019 – 2020",
      status: "Percentage: 80%",
      desc: "Built a solid academic foundation with a strong focus on science and mathematics, sparking an early interest in technology.",
      theme: "purple",
      icon: Award
    },
    {
      degree: "Secondary School (SSLC)",
      school: "Sri Venkateshwara Matriculation School, Mathur",
      date: "2018 – 2019",
      status: "Percentage: 95%",
      desc: "Demonstrated academic excellence and early leadership through extra-curricular engagements.",
      theme: "teal",
      icon: BookOpen
    }
  ];

  const themeStyles: Record<string, { border: string, bg: string, text: string, hex: string }> = {
    blue: { border: "border-blue-500", bg: "bg-blue-600", text: "text-blue-500", hex: "#3b82f6" },
    purple: { border: "border-purple-500", bg: "bg-purple-600", text: "text-purple-500", hex: "#a855f7" },
    teal: { border: "border-teal-500", bg: "bg-teal-600", text: "text-teal-500", hex: "#14b8a6" },
  };

  return (
    <section id="education" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            Education <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto perspective-[1000px] pb-10">
          {/* Static Background Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-800 -translate-x-1/2 rounded-full" />
          
          {/* Animated Glowing Line */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-teal-500 origin-top -translate-x-1/2 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)] z-0"
          />

          <div className="space-y-12 md:space-y-20">
            {education.map((edu, idx) => {
              const style = themeStyles[edu.theme];
              const isEven = idx % 2 === 0;
              const Icon = edu.icon;

              return (
                <div key={idx} className={`relative flex flex-col md:flex-row justify-between items-center w-full ${isEven ? "md:flex-row-reverse" : ""}`}>
                  {/* Empty space for alignment on Desktop */}
                  <div className="hidden md:block w-[calc(50%-3rem)]" />

                  {/* Glowing Node */}
                  <motion.div
                    initial={{ backgroundColor: "var(--theme-slate-800)", borderColor: "var(--theme-slate-700)", scale: 0.8, boxShadow: "0 0 0px transparent" }}
                    whileInView={{ 
                      backgroundColor: "var(--theme-slate-950)", 
                      borderColor: style.hex, 
                      scale: 1.2, 
                      boxShadow: `0 0 20px ${style.hex}` 
                    }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute left-8 md:left-1/2 top-1/2 w-6 h-6 rounded-full border-4 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center ${style.text}`}
                  >
                    <div className="w-2 h-2 bg-current rounded-full opacity-80" />
                  </motion.div>

                  {/* Content Card */}
                  <div className="w-[calc(100%-5rem)] ml-auto md:ml-0 md:w-[calc(50%-3rem)]">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50, rotateX: 30, z: -50 }}
                      whileInView={{ opacity: 1, x: 0, rotateX: 0, z: 0 }}
                      viewport={{ once: false, margin: "-50px" }}
                      transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: 0.1 }}
                      className={`glass-card p-6 md:p-8 rounded-2xl border-t-4 hover:bg-slate-800/80 transition-all ${style.border} relative overflow-hidden group`}
                    >
                      <div className={`absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-700 ${style.bg}`} />
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5 relative z-10">
                        <div className={`w-12 h-12 rounded-full bg-slate-800/80 flex items-center justify-center shrink-0 border border-slate-700 group-hover:${style.border} transition-colors duration-500 shadow-inner`}>
                          <Icon className={`w-6 h-6 ${style.text}`} />
                        </div>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-slate-100">{edu.degree}</h3>
                          <h4 className={`text-sm md:text-base font-semibold ${style.text} mt-1`}>{edu.school}</h4>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4 text-sm font-medium relative z-10">
                        <span className="flex items-center gap-1 text-slate-300 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-700/50">
                          <Calendar className="w-4 h-4 text-slate-400" /> {edu.date}
                        </span>
                        <span className="flex items-center gap-1 text-slate-300 bg-slate-800/60 px-3 py-1.5 rounded-full border border-slate-700/50">
                          <MapPin className="w-4 h-4 text-slate-400" /> {edu.status}
                        </span>
                      </div>
                      
                      <p className="text-slate-400 leading-relaxed text-sm md:text-base relative z-10">
                        {edu.desc}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}