import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Trophy, Users, Lightbulb } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-36 pb-20 flex flex-col justify-center overflow-hidden">
      
      {/* Soft Radial Silver Highlights (Backdrops) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.015] rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-[400px] h-[400px] bg-white/[0.01] rounded-full blur-3xl z-0 pointer-events-none" />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Column (Luxury Copywriting) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Apple-style Capsule Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              AI & Robotics Summer Workshop 2026
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-white mb-6"
          >
            Empower Your Child to <br />
            <span className="gradient-text-green-lime">Build the Future</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-normal"
          >
            An immersive, hands-on educational camp for young innovators aged 8–14. Learn advanced robotics, system coding, and AI model building from expert engineers.
          </motion.p>

          {/* Action Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 mb-20"
          >
            <a
              href="#enroll"
              className="group px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 shadow-apple-button"
            >
              Enroll Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform stroke-[2.5]" />
            </a>
            <a
              href="#about"
              className="px-7 py-3.5 rounded-full bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-white font-medium text-sm transition-all duration-300"
            >
              Learn More
            </a>
          </motion.div>

        </div>

        {/* Right Column (Abstract Metallic/Glass Siri-inspired AI Sphere) */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px]">
          
          {/* Concentric metallic orbiting tracks */}
          <div className="absolute w-[360px] h-[360px] md:w-[460px] md:h-[460px] rounded-full border border-white/[0.03] animate-spin [animation-duration:40s] pointer-events-none" />
          <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-dashed border-white/[0.05] animate-spin [animation-duration:25s] [animation-direction:reverse] pointer-events-none" />
          <div className="absolute w-[180px] h-[180px] md:w-[240px] md:h-[240px] rounded-full border border-white/[0.07] animate-pulse pointer-events-none" />

          {/* Premium core elements */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="relative z-10 w-[280px] h-[280px] md:w-[350px] md:h-[350px]"
          >
            <svg 
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full filter drop-shadow-[0_0_50px_rgba(255,255,255,0.06)]"
            >
              {/* Central Metallic Orb */}
              <circle cx="100" cy="100" r="45" fill="url(#metallicGradient)" className="stroke-white/10" strokeWidth="1" />
              
              {/* Outer Glass Ring */}
              <circle cx="100" cy="100" r="65" stroke="url(#silverSheen)" strokeWidth="1.5" strokeDasharray="30 15 40 25" className="animate-spin [animation-duration:35s]" />

              {/* Orbiting nodes (Minimal silver pins) */}
              <circle cx="50" cy="50" r="3" fill="#FFFFFF" className="animate-pulse" />
              <circle cx="150" cy="150" r="2" fill="#8E8E93" />
              <circle cx="170" cy="70" r="3.5" fill="#E5E5E7" className="animate-pulse" />
              <circle cx="35" cy="120" r="2.5" fill="#CCCCCC" />

              {/* Geometric floating AI orbits */}
              <path d="M 30 100 A 70 30 0 1 0 170 100" stroke="url(#silverSheen)" strokeWidth="1" opacity="0.3" transform="rotate(-30 100 100)" />
              <path d="M 30 100 A 70 30 0 1 0 170 100" stroke="url(#silverSheen)" strokeWidth="1" opacity="0.15" transform="rotate(45 100 100)" />

              {/* Defs block */}
              <defs>
                <radialGradient id="metallicGradient" cx="35%" cy="30%" r="65%" fx="35%" fy="30%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="25%" stopColor="#E5E5E7" />
                  <stop offset="70%" stopColor="#3A3A3C" />
                  <stop offset="100%" stopColor="#1C1C1E" />
                </radialGradient>
                
                <linearGradient id="silverSheen" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#8E8E93" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Float HUD widgets */}
            <motion.div
              animate={{ y: [3, -3, 3] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-8 left-0 px-4 py-2 glass-panel rounded-xl text-[11px] tracking-wider font-semibold text-zinc-300 border border-white/10"
            >
              System.Core: Active
            </motion.div>

            <motion.div
              animate={{ y: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-8 right-0 px-4 py-2 glass-panel rounded-xl text-[11px] tracking-wider font-semibold text-zinc-300 border border-white/10"
            >
              Model: v4.2.1
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Metrics Row (Charcoal glass cards) */}
      <div className="max-w-7xl mx-auto px-6 mt-20 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel flex items-center gap-6 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white tracking-tight">500+</h3>
              <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mt-1">Students Graduated</p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel flex items-center gap-6 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white tracking-tight">50+</h3>
              <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mt-1">Robotics Projects Built</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel flex items-center gap-6 p-6 rounded-2xl relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white tracking-tight">95%</h3>
              <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mt-1">Parent Satisfaction</p>
            </div>
          </motion.div>

        </div>
      </div>
      
    </section>
  );
};

export default Hero;
