import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const experiences = [
    {
      role: "Motivational Speaker",
      company: "School Events",
      date: "Past",
      location: "Local",
      desc: "Delivered motivational speeches at various school events, inspiring students to pursue their passions and overcome challenges.",
      theme: "blue"
    },
    {
      role: "Chairman",
      company: "Anti-Drug Club Committee",
      date: "Recent",
      location: "College",
      desc: "Organized awareness programs and led student initiatives to promote a drug-free environment on campus.",
      theme: "purple"
    }
  ];

  const themeStyles: Record<string, { border: string, bg: string, text: string, hex: string }> = {
    blue: { border: "border-blue-500", bg: "bg-blue-600", text: "text-blue-500", hex: "#3b82f6" },
    purple: { border: "border-purple-500", bg: "bg-purple-600", text: "text-purple-500", hex: "#a855f7" },
    teal: { border: "border-teal-500", bg: "bg-teal-600", text: "text-teal-500", hex: "#14b8a6" },
    amber: { border: "border-amber-500", bg: "bg-amber-600", text: "text-amber-500", hex: "#f59e0b" },
  };

  return (
    <section id="experience" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            Extra-Curricular <span className="text-gradient">Activities</span>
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
            {experiences.map((exp, idx) => {
              const style = themeStyles[exp.theme];
              const isEven = idx % 2 === 0;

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
                      
                      <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-2">{exp.role}</h3>
                      <div className={`flex flex-wrap items-center gap-3 mb-4 text-sm font-medium ${style.text}`}>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-4 h-4" /> {exp.company}
                        </span>
                        <span className="hidden md:inline text-slate-500">•</span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <Calendar className="w-4 h-4" /> {exp.date}
                        </span>
                        <span className="hidden md:inline text-slate-500">•</span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <MapPin className="w-4 h-4" /> {exp.location}
                        </span>
                      </div>
                      <p className="text-slate-400 leading-relaxed text-sm md:text-base relative z-10">
                        {exp.desc}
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