import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Construction, Code, Workflow, Binary, Rocket } from 'lucide-react';

export const LearningOutcomes: React.FC = () => {
  const outcomes = [
    {
      title: 'AI Fundamentals',
      desc: 'Understand how machines categorize, analyze, and learn patterns. We break neural networks into interactive logic blocks.',
      icon: Brain,
    },
    {
      title: 'Robotics Basics',
      desc: 'Master sensor-actuator logic loops, hardware microcontrollers, circuit loops, and electronic assemblies.',
      icon: Construction,
    },
    {
      title: 'Coding Skills',
      desc: 'Understand logic structures, variables, conditional scopes, and loops by writing modular system code scripts.',
      icon: Code,
    },
    {
      title: 'Automation Projects',
      desc: 'Construct functional automated systems including smart line-following cars and interactive light modules.',
      icon: Workflow,
    },
    {
      title: 'Critical Thinking',
      desc: 'Debug compiler glitches, troubleshoot circuit connections, and bypass system logical loops.',
      icon: Binary,
    },
    {
      title: 'Innovation Mindset',
      desc: 'Transition from digital consumer to hardware maker who engineers tactile physical solutions for real challenges.',
      icon: Rocket,
    },
  ];

  return (
    <section id="courses" className="py-28 bg-transparent relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Learning Outcomes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-white"
          >
            Empowerment Through <span className="gradient-text-green-lime">Skill Building</span>
          </motion.h2>
        </div>

        {/* outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                whileHover={{ 
                  y: -4,
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
                }}
                className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col items-start transition-all duration-300 relative group"
              >
                {/* Micro silver corner glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                {/* Icon wrapper */}
                <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6 group-hover:border-white/25 transition-all duration-300">
                  <Icon className="w-5 h-5 text-white group-hover:scale-105 transition-transform stroke-[1.5]" />
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3 tracking-wide">{item.title}</h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">{item.desc}</p>
                
                {/* Minimal line accent */}
                <div className="w-6 h-[1.5px] bg-white/10 group-hover:bg-white/40 group-hover:w-12 rounded-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default LearningOutcomes;
