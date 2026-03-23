import { motion } from "motion/react";
import { Download, GraduationCap, Code, Award, Briefcase, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            My <span className="text-gradient">Resume</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg">
            A summary of my academic background, technical skills, and professional experience.
          </p>
        </motion.div>

        {/* Action Button */}
        <div className="flex justify-center mb-12">
          <motion.a
            href="./public/Muthazhagan_M resume.pdf"
            download="Muthazhagan-Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all flex items-center gap-3"
          >
            <Download className="w-5 h-5" />
            <span>Download Full Resume (PDF)</span>
          </motion.a>
        </div>

        {/* Resume Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 md:p-12 border border-slate-700/50 shadow-[0_0_50px_rgba(59,130,246,0.1)] relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] -z-10" />

          {/* Header */}
          <div className="border-b border-slate-700/50 pb-8 mb-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight">Muthazhagan</h3>
              <p className="text-blue-400 font-medium mt-2 text-lg">Software Developer & UI/UX Designer</p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <div className="flex items-center gap-2 justify-center md:justify-end">
                <Mail className="w-4 h-4 text-slate-300" />
                <span>voicefactmuthu@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-end">
                <Phone className="w-4 h-4 text-slate-300" />
                <span>+91 82702 64342</span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-end">
                <MapPin className="w-4 h-4 text-slate-300" />
                <span>Kallakurichi, India</span>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Left Column */}
            <div className="space-y-10">
              {/* Education */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-200 border-b border-slate-700/50 pb-1 flex-1">Education</h4>
                </div>
                <div className="relative pl-4 border-l-2 border-slate-800 space-y-6">
                  <div className="relative">
                    <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[23px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                    <h5 className="font-bold text-slate-200 text-lg">B.E. Computer Science Engineering</h5>
                    <p className="text-blue-400 text-sm mb-2">Anna University • 2022 - 2026</p>
                    <p className="text-slate-400 text-sm leading-relaxed">Focusing on full-stack development, software engineering principles, and human-computer interaction.</p>
                  </div>
                </div>
              </section>

              {/* Skills */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                    <Code className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-200 border-b border-slate-700/50 pb-1 flex-1">Core Skills</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['HTML', 'CSS', 'JavaScript', 'React', 'Java', 'Python', 'UI/UX Design', 'Figma', 'Tailwind CSS', 'Node.js'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-full text-xs font-medium text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="space-y-10">
              {/* Projects */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-200 border-b border-slate-700/50 pb-1 flex-1">Featured Projects</h4>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-bold text-slate-200">E-Commerce Dashboard</h5>
                      <span className="text-xs font-medium px-2 py-1 bg-blue-500/10 text-blue-400 rounded">2023</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-2">React, Tailwind CSS, Chart.js</p>
                    <p className="text-slate-500 text-sm leading-relaxed">Designed and developed a responsive admin dashboard for monitoring real-time sales and user analytics.</p>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h5 className="font-bold text-slate-200">Portfolio Website</h5>
                      <span className="text-xs font-medium px-2 py-1 bg-blue-500/10 text-blue-400 rounded">2024</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-2">React, Framer Motion, Tailwind</p>
                    <p className="text-slate-500 text-sm leading-relaxed">A modern 3D animated portfolio showcasing projects and skills with interactive glassmorphism UI.</p>
                  </div>
                </div>
              </section>

              {/* Certifications */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-yellow-500/20 rounded-lg text-yellow-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-200 border-b border-slate-700/50 pb-1 flex-1">Certifications</h4>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
                    <div>
                      <h5 className="font-semibold text-slate-200 text-sm">Meta Front-End Developer Professional Certificate</h5>
                      <p className="text-slate-500 text-xs mt-1">Coursera • Issued 2023</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
                    <div>
                      <h5 className="font-semibold text-slate-200 text-sm">Google UX Design Professional Certificate</h5>
                      <p className="text-slate-500 text-xs mt-1">Coursera • Issued 2022</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
