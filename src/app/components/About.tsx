import { motion } from "motion/react";
import { User, Code2, BrainCircuit, Trophy } from "lucide-react";
const userPhoto = "/profile.jpeg";

export function About() {
  const cards = [
    {
      icon: <User className="w-6 h-6 text-blue-400" />,
      title: "Student",
      desc: "Final year CSE student at Annapoorana Engineering College",
    },
    {
      icon: <Code2 className="w-6 h-6 text-purple-400" />,
      title: "Developer",
      desc: "Passionate about building scalable frontend web applications",
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-teal-400" />,
      title: "Problem Solver",
      desc: "Love tackling complex algorithms and optimizing performance",
    },
    {
      icon: <Trophy className="w-6 h-6 text-amber-400" />,
      title: "Leader",
      desc: "Active hackathon participant and team leader",
    },
  ];

  return (
    <section id="about" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9, z: -100 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, z: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* User Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30, rotateY: -20 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 flex justify-center relative perspective-[1000px]"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass-card border border-blue-500/30 p-2 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 z-0 blur-xl" />
                <img 
                  src={userPhoto} 
                  alt="Muthazhagan" 
                  className="w-full h-full object-cover rounded-xl relative z-10 scale-105 hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-4 space-y-6"
            >
            <h3 className="text-2xl font-semibold text-slate-200">
              Transforming Ideas into Digital Reality
            </h3>
            <p className="text-slate-400 leading-relaxed text-lg">
              Hello! I'm Muthazhagan, a dedicated Computer Science Engineering
              student passionate about software development, UI/UX design, and 
              Artificial Intelligence.
            </p>
            <p className="text-slate-400 leading-relaxed text-lg">
              Currently pursuing my B.E. at Annapoorana Engineering College (2022-2026), 
              I possess a strong foundation in programming and web development. I thrive on 
              applying technical skills in real-world projects, leading student initiatives, 
              and continuously enhancing my professional growth.
            </p>
            
            <div className="pt-4 flex gap-4">
              <div className="px-6 py-4 glass-card rounded-xl border-l-4 border-l-blue-500">
                <span className="block text-3xl font-bold text-white mb-1">10+</span>
                <span className="text-sm text-slate-400 font-medium">Projects Built</span>
              </div>
              <div className="px-6 py-4 glass-card rounded-xl border-l-4 border-l-purple-500">
                <span className="block text-3xl font-bold text-white mb-1">5+</span>
                <span className="text-sm text-slate-400 font-medium">Hackathons</span>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card p-6 rounded-2xl hover:bg-slate-800/80 transition-all duration-300 border border-slate-700 hover:border-blue-500/50"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h4 className="text-lg font-semibold text-slate-200 mb-2">{card.title}</h4>
                <p className="text-sm text-slate-400">{card.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}
