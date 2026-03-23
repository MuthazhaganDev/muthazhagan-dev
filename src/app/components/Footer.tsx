import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-12 bg-slate-950 border-t border-slate-800 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="text-2xl font-bold tracking-tighter text-gradient mb-2">
            Muthazhagan
          </a>
          <p className="text-sm text-slate-500">
            Building digital experiences with code and design.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/MuthazhaganDev" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all border border-slate-800">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/muthumurugan007" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all border border-slate-800">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:voicefactmuthu@gmail.com" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all border border-slate-800">
            <Mail className="w-5 h-5" />
          </a>
        </div>

      </div>
      
      <div className="w-full mt-10 pt-6 border-t border-slate-900 text-center">
        <p className="text-sm text-slate-600">
          &copy; {currentYear} Muthazhagan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
