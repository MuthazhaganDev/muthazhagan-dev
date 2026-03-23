import { motion } from "motion/react";
import { Code2, Monitor, Atom, FileJson } from "lucide-react";

export function HeroWorkspace() {
  return (
    <div className="w-full h-[400px] lg:h-[500px] flex items-center justify-center perspective-[1200px]">
      <motion.div
        className="relative w-72 h-72 md:w-80 md:h-80"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateX: [60, 65, 60],
          rotateZ: [-10, 10, -10],
          y: [-15, 15, -15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Glow / Desk Base */}
        <div 
          className="absolute inset-0 -inset-x-12 -inset-y-12 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-3xl shadow-[0_0_100px_rgba(59,130,246,0.3)]" 
          style={{ transform: "translateZ(-50px)" }} 
        />
        
        {/* Desk Surface */}
        <div 
          className="absolute inset-0 rounded-full border-2 border-blue-500/30 bg-slate-900/60 backdrop-blur-md" 
          style={{ 
            transform: "translateZ(0px)", 
            boxShadow: "inset 0 0 50px rgba(59, 130, 246, 0.2), 0 20px 40px rgba(0,0,0,0.5)" 
          }} 
        />

        {/* Laptop Base */}
        <div 
          className="absolute left-1/2 top-1/2 -ml-20 -mt-14 w-40 h-28 bg-slate-800 rounded-xl border border-slate-600 shadow-2xl"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(2px)" }}
        >
          {/* Keyboard Layout */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-32 h-12 bg-slate-900 rounded flex flex-wrap gap-[2px] p-1 shadow-inner">
             {Array.from({ length: 45 }).map((_, i) => (
                <div key={i} className="h-1.5 bg-slate-700 rounded-sm" style={{ width: i % 7 === 0 ? '12px' : '8px' }} />
             ))}
             {/* Spacebar */}
             <div className="h-1.5 w-16 bg-slate-700 rounded-sm mx-auto mt-0.5" />
          </div>
          {/* Trackpad */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-10 h-1.5 bg-slate-700/50 rounded-sm" />

          {/* Laptop Screen */}
          <div 
            className="absolute bottom-full left-0 w-40 h-28 bg-slate-900 rounded-t-xl border-2 border-slate-700 origin-bottom overflow-hidden shadow-[0_-10px_30px_rgba(59,130,246,0.2)]"
            style={{ transformStyle: "preserve-3d", transform: "rotateX(-100deg)" }}
          >
            {/* Screen glow & content */}
            <div className="absolute inset-0 bg-blue-500/10" />
            
            {/* Window Top Bar */}
            <div className="w-full h-3 bg-slate-800 flex items-center px-1.5 gap-1">
              <div className="w-1 h-1 rounded-full bg-red-400" />
              <div className="w-1 h-1 rounded-full bg-yellow-400" />
              <div className="w-1 h-1 rounded-full bg-green-400" />
            </div>

            {/* Code Lines */}
            <div className="p-2 space-y-1.5 mt-1">
              <div className="w-16 h-1 bg-purple-400/80 rounded" />
              <div className="w-24 h-1 bg-blue-400/80 rounded ml-2" />
              <div className="w-20 h-1 bg-green-400/80 rounded ml-2" />
              <div className="w-24 h-1 bg-yellow-400/80 rounded ml-4" />
              <div className="w-12 h-1 bg-purple-400/80 rounded" />
            </div>
            
            {/* Animated Cursor */}
            <motion.div 
              animate={{ opacity: [1, 0, 1] }} 
              transition={{ duration: 1, repeat: Infinity }} 
              className="absolute bottom-3 left-2 w-1 h-2.5 bg-blue-400"
            />
          </div>
        </div>

        {/* Coffee Mug */}
        <div 
          className="absolute right-10 bottom-16 w-8 h-8" 
          style={{ transformStyle: "preserve-3d", transform: "translateZ(0px)" }}
        >
           {/* Shadow */}
           <div className="w-8 h-8 rounded-full bg-black/50 blur-sm absolute" />
           {/* Mug Body Stack for 3D effect */}
           {Array.from({ length: 12 }).map((_, i) => (
             <div key={i} className="absolute w-8 h-8 rounded-full bg-slate-200 border border-slate-300" style={{ transform: `translateZ(${i}px)` }} />
           ))}
           {/* Mug Top / Coffee */}
           <div className="absolute w-8 h-8 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center" style={{ transform: `translateZ(12px)` }}>
              <div className="w-5 h-5 rounded-full bg-amber-900" />
           </div>
           {/* Mug Handle */}
           <div className="absolute -right-2 top-1.5 w-4 h-5 rounded-full border-[3px] border-slate-200" style={{ transform: "translateZ(6px) rotateY(90deg)" }} />
        </div>

        {/* Floating Code Screen */}
        <motion.div 
          className="absolute left-1/2 top-1/2 -ml-32 -mt-32 w-28 h-20 bg-slate-900/80 backdrop-blur-md rounded-lg border border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.3)] overflow-hidden flex flex-col"
          style={{ rotateX: -90, rotateY: 15 }}
          animate={{ z: [60, 75, 60] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
        >
          <div className="w-full h-2.5 bg-slate-800/80 flex items-center px-1 gap-0.5 border-b border-purple-500/30">
            <div className="w-1 h-1 rounded-full bg-slate-400" />
            <div className="w-1 h-1 rounded-full bg-slate-400" />
          </div>
          <div className="p-1.5 space-y-1 text-[6px] font-mono text-purple-400 leading-tight">
            <div><span className="text-pink-400">const</span> <span className="text-blue-300">work</span> = () =&gt; {'{'}</div>
            <div className="pl-2">design();</div>
            <div className="pl-2">code();</div>
            <div className="pl-2">deploy();</div>
            <div>{'}'}</div>
          </div>
        </motion.div>

        {/* Floating Icons */}
        
        {/* React */}
        <motion.div
          className="absolute left-1/2 top-1/2 -ml-8 -mt-24 w-10 h-10 bg-cyan-900/50 backdrop-blur-md rounded-full border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center justify-center text-cyan-400"
          style={{ rotateX: -90 }}
          animate={{ z: [90, 110, 90] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0, ease: "easeInOut" }}
        >
          <Atom className="w-5 h-5 animate-[spin_4s_linear_infinite]" />
        </motion.div>

        {/* JavaScript */}
        <motion.div
          className="absolute left-1/2 top-1/2 ml-16 -mt-16 w-10 h-10 bg-yellow-900/50 backdrop-blur-md rounded-xl border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.4)] flex items-center justify-center text-yellow-400 font-bold text-xs"
          style={{ rotateX: -90 }}
          animate={{ z: [70, 90, 70] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
        >
          JS
        </motion.div>

        {/* CSS */}
        <motion.div
          className="absolute left-1/2 top-1/2 ml-20 mt-4 w-9 h-9 bg-blue-900/50 backdrop-blur-md rounded-xl border border-blue-400/50 shadow-[0_0_15px_rgba(96,165,250,0.4)] flex items-center justify-center text-blue-400 font-bold text-[10px]"
          style={{ rotateX: -90 }}
          animate={{ z: [50, 65, 50] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2, ease: "easeInOut" }}
        >
          CSS
        </motion.div>

        {/* HTML */}
        <motion.div
          className="absolute left-1/2 top-1/2 -ml-28 mt-8 w-9 h-9 bg-orange-900/50 backdrop-blur-md rounded-xl border border-orange-500/50 shadow-[0_0_15px_rgba(249,115,22,0.4)] flex items-center justify-center text-orange-400 font-bold text-[10px]"
          style={{ rotateX: -90 }}
          animate={{ z: [80, 65, 80] }}
          transition={{ duration: 5.5, repeat: Infinity, delay: 1.5, ease: "easeInOut" }}
        >
          HTML
        </motion.div>

      </motion.div>
    </div>
  );
}
