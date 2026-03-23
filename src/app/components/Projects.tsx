import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useRef } from "react";

interface Project {
  title: string;
  desc: string;
  image: string;
  tags: string[];
}

function ProjectCard3D({ project, idx }: { project: Project; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      className="relative group h-full perspective-[1200px] z-10"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="glass-card rounded-2xl flex flex-col h-full border border-slate-700/50 group-hover:border-blue-500/80 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] transition-colors duration-500 relative bg-slate-900/80 w-full"
      >
        {/* Glow behind the card on hover */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10 transition-all duration-500 rounded-2xl pointer-events-none" 
          style={{ transform: "translateZ(-1px)" }}
        />

        <div className="relative h-48 sm:h-56 overflow-hidden rounded-t-2xl" style={{ transform: "translateZ(30px)" }}>
          <ImageWithFallback
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
        </div>
        
        <div className="p-6 flex flex-col flex-grow relative z-10" style={{ transform: "translateZ(40px)" }}>
          <div className="absolute -top-6 right-6 flex gap-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0" style={{ transform: "translateZ(50px)" }}>
            <button className="p-3 bg-slate-900 rounded-full text-slate-300 hover:text-blue-400 hover:scale-110 transition-all border border-slate-700 shadow-xl cursor-pointer">
              <Github className="w-4 h-4" />
            </button>
            <button className="p-3 bg-slate-900 rounded-full text-slate-300 hover:text-blue-400 hover:scale-110 transition-all border border-slate-700 shadow-xl cursor-pointer">
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <h3 className="text-xl font-bold text-slate-100 mb-3 drop-shadow-md">{project.title}</h3>
          <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto" style={{ transform: "translateZ(20px)" }}>
            {project.tags.map((tag: string, tIdx: number) => (
              <span
                key={tIdx}
                className="px-3 py-1 text-xs font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 rounded-full shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const projects = [
    {
      title: "Online Examination System",
      desc: "Developed a basic online examination system with features such as user authentication, question management, exam submission, and result calculation.",
      image: "https://images.unsplash.com/photo-1614492898637-435e0f87cef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBleGFtaW5hdGlvbiUyMGV4YW0lMjB3ZWJzaXRlJTIwZGFyayUyMG1vZGUlMjB1aXxlbnwxfHx8fDE3NzM2ODM3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    },
    {
      title: "Portfolio Website",
      desc: "A modern, interactive 3D animated portfolio showcasing my skills and projects. Built with React and Tailwind CSS.",
      image: "https://images.unsplash.com/photo-1702479744062-1880502275b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjB3ZWJzaXRlJTIwbGF5b3V0JTIwZGFya3xlbnwxfHx8fDE3NzM2Nzk5NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React", "Tailwind CSS", "Motion", "UI Design"],
    },
    {
      title: "VelDB Dashboard UI",
      desc: "A sleek, dark-themed dashboard interface for database management. Focuses on intuitive data visualization and user experience.",
      image: "https://images.unsplash.com/photo-1590010358311-55d7c0769a3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb2RpbmclMjBkYXNoYm9hcmQlMjB1aSUyMGRhcmt8ZW58MXx8fHwxNzczNjc5OTM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Figma", "React", "Frontend", "Dashboard"],
    },
    {
      title: "UI/UX Design Projects",
      desc: "A collection of mobile app interfaces and web layouts focused on user-centric design principles and modern aesthetics.",
      image: "https://images.unsplash.com/photo-1640653410511-bee9946865ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwbW9iaWxlJTIwYXBwfGVufDF8fHx8MTc3MzY0NTI5N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["UI/UX", "Wireframing", "Prototyping", "Figma"],
    },
  ];

  return (
    <section id="projects" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9, z: -100 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, z: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1200px]">
          {projects.map((project, idx) => (
            <ProjectCard3D key={idx} project={project} idx={idx} />
          ))}
        </div>
        </motion.div>
      </div>
    </section>
  );
}
