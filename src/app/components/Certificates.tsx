import { motion } from "motion/react";
import { Award, CheckCircle } from "lucide-react";

export function Certificates() {
  const certificates = [
    {
      title: "Mobile App Development",
      issuer: "George Academy",
      icon: "purple",
    },
    {
      title: "Java Software Development",
      issuer: "Infosys Foundation CSR Program",
      icon: "blue",
    },
  ];

  return (
    <section id="certificates" className="w-full py-24 px-6 relative z-10 bg-slate-950/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            Licenses & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 md:p-8 rounded-2xl flex items-center gap-6 border border-slate-700/50 hover:border-blue-500/50 transition-colors"
            >
              <div className={`w-16 h-16 rounded-2xl bg-${cert.icon}-500/10 flex items-center justify-center shrink-0 border border-${cert.icon}-500/30`}>
                <Award className={`w-8 h-8 text-${cert.icon}-400`} />
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-1">{cert.title}</h3>
                <div className="flex items-center gap-2 text-slate-400">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="font-medium text-sm">{cert.issuer}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
