import { motion } from "motion/react";
import { Mail, Linkedin, Github, Phone, Send, Download } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!");
  };

  const handleDownloadResume = () => {
    toast.success("Resume download started!");
  };

  const contactLinks = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "voicefactmuthu@gmail.com",
      href: "mailto:voicefactmuthu@gmail.com",
      color: "blue"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "linkedin.com/in/muthumurugan007",
      href: "https://linkedin.com/in/muthumurugan007",
      color: "blue"
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      value: "github.com/MuthazhaganDev",
      href: "https://github.com/MuthazhaganDev",
      color: "slate"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91 82702 64342",
      href: "tel:+918270264342",
      color: "green"
    }
  ];

  return (
    <section id="contact" className="w-full py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl perspective-[1000px]">
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -20, scale: 0.9, z: -100 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1, z: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-8" />
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            I'm currently available for freelance work and full-time opportunities. 
            Whether you have a project to discuss or just want to say hi, my inbox is open!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Contact Info & Resume */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card p-8 rounded-3xl space-y-6">
              <h3 className="text-2xl font-bold text-slate-100 border-b border-slate-700 pb-4">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                {contactLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-800/80 transition-colors group border border-transparent hover:border-slate-700"
                  >
                    <div className={`w-12 h-12 rounded-full bg-${link.color}-500/10 flex items-center justify-center text-${link.color}-400 group-hover:scale-110 transition-transform`}>
                      {link.icon}
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">{link.label}</p>
                      <p className="text-slate-200 font-semibold group-hover:text-blue-400 transition-colors">
                        {link.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Resume Card */}
            <div id="resume" className="glass-card p-8 rounded-3xl text-center bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
              <h3 className="text-xl font-bold text-slate-100 mb-2">My Resume</h3>
              <p className="text-sm text-slate-400 mb-6">Download to learn more about my experience and skills.</p>
              <button
                onClick={handleDownloadResume}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass-card p-8 md:p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-slate-100 mb-8">Send me a message</h3>
            
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-100 transition-all placeholder-slate-500"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-100 transition-all placeholder-slate-500"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-100 transition-all placeholder-slate-500"
                  placeholder="Project Inquiry"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Message</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-100 transition-all placeholder-slate-500 resize-none"
                  placeholder="Hello Muthazhagan, I'd like to discuss..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 ml-2" />
              </button>
            </form>
          </motion.div>

        </div>
        </motion.div>
      </div>
    </section>
  );
}
